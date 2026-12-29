  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: exGive, exGone, exMemo, exText
  uses settings.js: IN, WS
  uses documents.js: pgList
  uses slides.js: FILE, slGet
  uses decks.js: dkGet
  uses archive.js: SHF
  uses mine.js: wsGive
  uses shared.js: viewer, wrote
  */
  // ---- the example every browser gets (step NV1; the owner, 20 December 2026: "This is only for testing temporarily. This won't be
  // given to users, so there's no such switch needed. Make it default available on the app. User should be able to click on the three
  // dots and delete dashboards or presentations." and, for a browser that already holds work, "Yes, added once beside it"). The
  // fictional company's dashboards, its How to and its presentation are a workspace document of their own beside the page
  // (`example/brenvo.json.gz`, compressed by tools/make-example.py and copied by the build); once per browser it is fetched, unpacked and added
  // beside what is kept (`PORTAL.workspace.give`: nothing of the person's replaced), then the page opens again with it. Each piece is then the
  // user's like any other: deleted with its three dots, it stays deleted ("portal.example" remembers it; carried by a backup).
  // Not in a downloaded file, for a viewer, from a disk, or where no file stands beside the page (a build for another company).
  var EX_GIVEN = "portal.example", EX_FILE = "example/brenvo.json.gz";
  // the file's bytes -> its text: gzip unpacked by the browser's own DecompressionStream (a host that already unpacked it hands the text)
  function exText(buf) {
    if (!buf) return null; var b = new Uint8Array(buf);
    if (b.length > 2 && b[0] === 0x1f && b[1] === 0x8b) { if (typeof DecompressionStream !== "function") return null; return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); }
    return new TextDecoder().decode(b);
  }
  // ---- every browser, every version (observation 436; the owner, 20 December 2026: "Brenvo used case is like [the first company's] data,
  // appears for all users wherever they access their browser from", "Allow complete delete if user doesn't want it", and on how far a delete
  // reaches: "This browser, for good"). The example is part of the app: each time the app opens it asks the example's version
  // (`example/brenvo.v`, beside the file, written by the build); "portal.example" remembers, piece by piece (each dashboard, each
  // presentation), what was given: its mark as given (`m`, "?" until the next opening reads it), its ids, names and records, and the
  // pieces deleted. A browser that lacks a piece (never had it, lost it, had it before the example was given this way) is given it; a
  // newer version replaces a piece the person did not change since it was given, and adds what is new; a piece the person changed is
  // kept as they made it (the newer version of that piece is not given beside it); a piece deleted (Recently deleted, then past its
  // seven days or Delete now) is gone in this browser for good, never given back by a reload or a newer version; put back from Recently
  // deleted, it is the person's again. Where no version stands beside the file, the example is given once, as before ("1").
  var EX_V = "example/brenvo.v", EX_TRY = "portal.example-tried";
  function exMemo() {
    var m = null; try { m = JSON.parse(localStorage.getItem(EX_GIVEN) || "null"); } catch (e) { m = null; }
    if (!m || typeof m !== "object" || Array.isArray(m)) m = { v: m == null ? "" : String(m) };
    var fp = {}, ok = function (x) { return /^[a-z0-9:.-]{1,60}$/.test(String(x)); };
    Object.keys(m.fp && typeof m.fp === "object" ? m.fp : {}).forEach(function (k) {
      var e = m.fp[k]; if (!/^(page|deck|slide)-[a-z0-9]{1,40}$/.test(k) || !e || typeof e !== "object") return;
      fp[k] = { m: /^[a-z0-9?]{0,30}$/.test(String(e.m || "")) ? String(e.m || "") : "", ids: (Array.isArray(e.ids) ? e.ids : []).filter(ok).map(String), names: (Array.isArray(e.names) ? e.names : []).filter(ok).map(String), recs: (Array.isArray(e.recs) ? e.recs : []).filter(ok).map(String) };
    });
    return { v: /^[0-9a-z]{1,40}$/.test(String(m.v || "")) ? String(m.v) : "", fp: fp, gone: (Array.isArray(m.gone) ? m.gone : []).filter(function (k) { return /^(page|deck|slide)-[a-z0-9]{1,40}$/.test(String(k)); }).map(String) };
  }
  function exKeep(m) { try { localStorage.setItem(EX_GIVEN, JSON.stringify(m)); } catch (e) {} }
  // a piece of the example moved to Recently deleted is gone here for good; put back from there, it is not (archive.js asks)
  function exGone(key, on) {
    if (FILE) return; var m = exMemo(); if (!m.fp[key]) return;
    var was = m.gone.indexOf(key) >= 0; if (was === !!on) return;
    m.gone = m.gone.filter(function (k) { return k !== key; }); if (on) m.gone.push(key); exKeep(m);
  }
  function exHere(key) { var m = /^(page|deck|slide)-([a-z0-9]+)$/.exec(key); return !!m && (m[1] === "page" ? pgList().some(function (p) { return p.id === m[2]; }) : m[1] === "deck" ? !!dkGet(m[2]) : !!slGet(m[2])); }
  function exGive() {
    if (FILE || viewer() || !WS || !WS.add || !WS.give || !IN || typeof fetch !== "function" || !/^https?:$/.test(location.protocol)) return;
    var m; try { localStorage.getItem(EX_GIVEN); m = exMemo(); } catch (e) { return; }
    var sh = SHF ? SHF.read() : { archived: [], deleted: [] }, shelved = {};
    sh.archived.concat(sh.deleted).forEach(function (e) { shelved[e.key] = 1; });
    sh.deleted.forEach(function (e) { if (m.fp[e.key] && m.gone.indexOf(e.key) < 0) m.gone.push(e.key); });
    // what was given at the last opening is read now, as this opening found it: its mark as given
    var wait = Object.keys(m.fp).filter(function (k) { return m.fp[k].m === "?"; });
    Promise.all(wait.map(function (k) { return WS.mark(m.fp[k]).then(function (x) { m.fp[k].m = x; }); })).then(function () {
      if (wait.length) exKeep(m);
      return fetch(EX_V, { cache: "no-cache", credentials: "same-origin" }).then(function (r) { return r.ok ? r.text() : "1"; }, function () { return "1"; });
    }).then(function (v) {
      v = String(v || "").trim(); if (!/^[0-9a-z]{1,40}$/.test(v)) v = "1";
      var miss = Object.keys(m.fp).filter(function (k) { return m.gone.indexOf(k) < 0 && !shelved[k] && !exHere(k); });
      if (m.v === v && !miss.length) return;
      var tried = v + ":" + miss.sort().join(",");
      try { if (sessionStorage.getItem(EX_TRY) === tried) return; sessionStorage.setItem(EX_TRY, tried); } catch (e) {}      // once a visit for the same: a piece that cannot be kept is never asked for in a loop
      return fetch(EX_FILE, { credentials: "same-origin" }).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(exText).then(function (text) {
        var doc = null; try { doc = text ? JSON.parse(text) : null; } catch (e) {}
        if (!doc || doc.kind !== WS.kind) return;
        if (doc.more && typeof doc.more === "object") delete doc.more[EX_GIVEN];
        var first = !m.v && !Object.keys(m.fp).length, P = WS.pieces(doc), skip = [], fresh = [], kept = 0;
        return Promise.all(P.map(function (p) { return Promise.all([WS.mark(p), WS.mark(p, doc)]); })).then(function (marks) {
          P.forEach(function (p, i) {
            var now = marks[i][0], theirs = marks[i][1], was = m.fp[p.key], e = { m: "?", ids: p.ids, names: p.names, recs: p.recs };
            if (m.gone.indexOf(p.key) >= 0 || shelved[p.key]) { skip.push(p.ids); if (!was) m.fp[p.key] = Object.assign(e, { m: "" }); return; }
            if (!exHere(p.key) || (was && (was.m === "?" || was.m === now))) { fresh.push(p.ids); m.fp[p.key] = e; return; }      // not here, or here as it was given: the example's as it is now
            skip.push(p.ids); kept++;
            if (!was) m.fp[p.key] = Object.assign(e, { m: now === theirs ? now : "" });      // here from before, as the example has it, or as the person made it: theirs
          });
          var inDoc = {}; P.forEach(function (p) { inDoc[p.key] = 1; }); Object.keys(m.fp).forEach(function (k) { if (!inDoc[k]) delete m.fp[k]; });      // a piece the example no longer holds is no longer asked for
          m.v = v;
          if (!fresh.length) { exKeep(m); return; }
          return wsGive(doc, { skip: skip, fresh: fresh }).then(function () {
            exKeep(m);
            wrote(first ? "The example added: " + (doc.pages || []).length + " dashboards and " + (doc.decks || []).length + " presentation" : "The example brought up to date: " + fresh.length + (fresh.length === 1 ? " piece" : " pieces") + (kept ? ", " + kept + " kept as you changed " + (kept === 1 ? "it" : "them") : ""));
            location.reload();
          });
        });
      });
    }).then(null, function () {});
  }
