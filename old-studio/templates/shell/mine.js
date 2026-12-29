  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: mdGone, mineSoon, mineStart, wsGive
  uses head.js: current, HOSTED, ROUTES
  uses bar.js: say
  uses settings.js: IN, WS
  uses documents.js: KP, pagesData, pgApart, pgList, pgRemove, pgRoom, pgRoute, tbEntry
  uses slides.js: FILE, slRead
  uses archive.js: pgAway, shared, SHF, shFind, shGone, shMove
  uses example.js: exMemo, exText
  uses shared.js: viewer
  */
  // ---- each person's own work follows them (step SC-store with DM1; the owner's observation 340: "one object per person for their own
  // work, changes only, pushed at once"). Where the shared store answers from its objects (`objects` in its answer, so the host binds
  // them), what a person makes for themselves is kept in their own object too, besides this browser: boards, plans and
  // the figures they typed or pasted (`MINE`, one line a kind; dashboards since step DRV2, decks a line here later, PF3b owns the slides).
  // The browser's copy stays the offline copy: it is read and written as before, and this part only carries it. The first time, what this
  // browser holds is carried into the person's object once and joined with what another device carried (nothing lost); after that a
  // change written here is sent a few seconds later, and a newer copy from another device is taken when the tab is shown again. What was
  // last carried is remembered per kind (`portal.mine`, this browser's own: its stamp at the store and a short sign of the text), so a
  // return with nothing changed asks only the stamps. With no object binding, in a file, for a viewer and in the artifact nothing here runs.
  //   MINE: [kind, the name kept under, read() -> value | Promise, write(value) | null (carried up only)]
  var MINE_REC = "portal.mine", mineOn = false, mineBusy = false, mineAgain = false, mineT = 0, mineSaid = {};
  function mineLS(k) { return { read: function () { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v && typeof v === "object" ? v : null; } catch (e) { return null; } },
    write: function (v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mineSay("This browser has no room left: your work is kept in your store only."); } } }; }
  // what is carried follows the workspace's one rule of what is kept (step DM3, `PORTAL.workspace.keeps`): a source set aside is carried
  // with when it was set aside (`aside`), nothing is dropped from the person's object by it; a source the person removed is no longer carried
  function mineSources() {                                            // the figures typed or pasted (a page from no file): values, carried up
    var IN0 = PORTAL.ingest, out = {}, l = []; try { l = pgApart().filter(function (p) { return KP ? KP.typed(p) : !p.file || /^(Typed|Pasted) figures/.test(p.file); }); } catch (e) { l = []; }
    if (!IN0 || !IN0.kept || !l.length) return Promise.resolve(null);
    return Promise.all(l.map(function (p) { return IN0.kept("page:" + p.id).then(function (r) { if (r && r.data) { out[p.id] = { at: String(p.when || ""), title: p.title, file: p.file || "", data: r.data }; if (KP && KP.older(p)) out[p.id].aside = String(p.aside); } }, function () {}); }))
      .then(function () { return Object.keys(out).length ? out : null; });
  }
  // ---- dashboards follow the person by themselves (step DRV2, docs/briefs/DRV-build.md part 2; the owner, 21 December 2026: "The shared
  // store", "The data travels too", "Deleted on both"). The kind `dashboards` is an index, one entry a dashboard of one's own: { at (when it
  // last changed), t (its title), s and w (Archived or Recently deleted, and since when), by (the dashboard it was put away with), d (its
  // description's file), r (its figures' file) }, or { at, gone } once it is deleted for good; the store joins two devices' indexes entry
  // by entry, the later `at` staying. A dashboard's description (its line and every part kept under its id, PORTAL.workspace.piece) and its
  // figures (its record, a data set of up to 200,000 rows and more) are the person's files (?file=), packed and in parts of the size the
  // store says (?mine=stamps `files`), each sent only when it changed and read back whole and checked (`sig`) before anything is kept; a
  // file too large for the store keeps the dashboard in this browser, said in words, never cut. Taken, a dashboard is put in place by the
  // workspace's one rule (`give`) and put away or deleted for good by the shelf's own moves, as a person's own delete. `portal.mine`
  // remembers, per dashboard, the entry last carried and whether it is in place here (`dash`). The example (Brenvo) is never sent: each
  // device keeps its own given copy. Without the host's file store nothing of this runs (said once).
  var MD = { files: null, rw: {}, skip: {}, gone: {}, q: Promise.resolve(), names: { "portal.pages": 1, "portal.shelf": 1, "portal.widgets": 1 } };      // the store's sizes of a file, the records' marks this visit, what could not be kept this visit, what was removed here, the gives in turn
  // two documents given at once would each write back what the browser kept before the other (the example's and a dashboard's): one at a time
  function wsGive(d, plan) { var r = MD.q.then(function () { return WS.give(d, plan); }); MD.q = r.then(null, function () {}); return r; }
  // a dashboard removed for good here (the page store's one removal, `pgRemove`): only such a removal is sent as `gone`; one that is
  // simply not here (a browser that lost it) is put in place again from the store
  function mdGone(id) { MD.gone[id] = 1; try { var r = JSON.parse(localStorage.getItem(MINE_REC) || "null"); if (r && typeof r === "object") { r.gone = r.gone && typeof r.gone === "object" ? r.gone : {}; r.gone[id] = 1; localStorage.setItem(MINE_REC, JSON.stringify(r)); } } catch (e) {} }
  function mdOwn() { var fp = {}; try { fp = exMemo().fp; } catch (e) {} return function (id) { return !fp["page-" + id]; }; }
  function mdSteady(v) { return Array.isArray(v) ? "[" + v.map(mdSteady).join(",") + "]" : v && typeof v === "object" ? "{" + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ":" + mdSteady(v[k]); }).join(",") + "}" : JSON.stringify(v === undefined ? null : v); }
  function mdOk(j) { if (!j || !j.ok || !j.file) throw new Error("not kept"); return j; }
  // a text -> the person's file `key`, packed (gzip where the browser can) and in parts; -> { sig, n }
  function mdSend(key, text) {
    var F = MD.files, raw = new TextEncoder().encode(text);
    var packed = typeof CompressionStream === "function" ? new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer().then(function (b) { return new Uint8Array(b); }) : Promise.resolve(raw);
    return packed.then(function (b) {
      var n = Math.max(1, Math.ceil(b.length / F.part)), p = Promise.resolve();
      if (n > F.parts) { var big = new Error("too large"); big.big = true; throw big; }
      for (var i = 0; i < n; i++) (function (i) { p = p.then(function () { return mineAsk("file=" + key + "&part=" + i, { method: "POST", headers: { "content-type": "application/octet-stream" }, body: b.slice(i * F.part, (i + 1) * F.part) }).then(mdOk); }); })(i);
      return p.then(function () { return mineAsk("file=" + key + "&keep=" + n, { method: "POST" }).then(mdOk); }).then(function () { return { sig: mineSig(text), n: n }; });
    });
  }
  // the person's file `key` read back whole, unpacked, and the same as was sent, else refused
  function mdTake(key, f) {
    var parts = [], p = Promise.resolve();
    for (var i = 0; i < f.n; i++) (function (i) { p = p.then(function () { return fetch("/api/store?file=" + key + "&part=" + i, { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw new Error("no part"); return r.arrayBuffer(); }).then(function (b) { parts.push(new Uint8Array(b)); }); }); })(i);
    return p.then(function () { var all = new Uint8Array(parts.reduce(function (s, x) { return s + x.length; }, 0)), o = 0; parts.forEach(function (x) { all.set(x, o); o += x.length; }); return exText(all.buffer); })
      .then(function (t) { if (typeof t !== "string" || mineSig(t) !== f.sig) throw new Error("not whole"); return JSON.parse(t); });
  }
  function mdRecW(id) {                                               // a record's mark (its name and when), read once a visit from its head alone (step DA3p2b)
    if (MD.rw[id] != null) return Promise.resolve(MD.rw[id]);
    return (IN.head || IN.kept)("page:" + id).then(function (r) { return (MD.rw[id] = r ? String(r.name || "") + "|" + String(r.when || "") : ""); }, function () { return ""; });
  }
  // the index as this browser has it: every entry last carried, with what changed here since (a new `at`, its files sent first)
  function mdRead(rec) {
    var D = rec.dash = rec.dash && typeof rec.dash === "object" && !Array.isArray(rec.dash) ? rec.dash : {}, own = mdOwn(), now = new Date().toISOString(), here = {}, wait = {};
    var G = rec.gone = Object.assign({}, rec.gone && typeof rec.gone === "object" ? rec.gone : {}, MD.gone);
    Object.keys(D).forEach(function (id) { if (D[id] && !D[id].ok) wait[id] = D[id].e; });
    return Promise.resolve(Object.keys(wait).length ? mdWrite(wait, rec) : null).then(function () {
      pgApart().forEach(function (p) { if (own(p.id)) here[p.id] = { p: p }; });      // (a presentation's own figures go where presentations go, which is not here yet)
      var sh = SHF ? SHF.read() : { archived: [], deleted: [] };
      [["archived", sh.archived], ["deleted", sh.deleted]].forEach(function (x) { x[1].forEach(function (e) {
        var m = /^(?:page|data)-([a-z0-9]{4,12})$/.exec(String(e.key || "")); if (!m || !e.doc || !Array.isArray(e.doc.pages)) return;
        e.doc.pages.forEach(function (p) { if (p && own(String(p.id)) && !here[p.id]) here[p.id] = { p: p, s: x[0], w: String(e.when || ""), by: p.id === m[1] ? "" : m[1] }; });
      }); });
      if (!Object.keys(here).length && !Object.keys(D).length) return null;
      var p = Promise.resolve();
      Object.keys(here).concat(Object.keys(D).filter(function (id) { return !here[id]; })).sort().forEach(function (id) {
        p = p.then(function () { return mdOne(id, here[id], D, now, G); }).then(null, function (e) { if (e && e.big) mineSay("A dashboard's figures are too large for your store: it stays in this browser."); });
      });
      return p.then(function () { var out = {}; Object.keys(D).sort().forEach(function (id) { if (D[id] && D[id].e) out[id] = D[id].e; }); return out; });
    });
  }
  function mdOne(id, h, D, now, G) {
    var was = D[id] || null;
    if (was && !was.ok) return;                                       // the store's newer form is not in place here yet: it stays as the store has it
    if (!h) {                                                         // deleted for good here: the entry says so, the files go; else it is put back
      if (!was || was.e.gone) { delete G[id]; delete MD.gone[id]; return; }
      if (!G[id]) { D[id] = { e: was.e, ok: 0 }; return; }
      delete G[id]; delete MD.gone[id]; D[id] = { e: { at: now, gone: 1 }, ok: 1 };
      ["d-", "r-"].forEach(function (k) { mineAsk("file=" + k + id + "&keep=0", { method: "POST" }).then(null, function () {}); }); return;
    }
    var loc = WS.piece([id]).local, bare = {}; Object.keys(loc).forEach(function (k) { MD.names[k] = 1; });
    if (h.s) loc["portal.pages"] = JSON.stringify([h.p]);               // put away, its line stands on the shelf
    Object.keys(loc).forEach(function (k) { bare[k] = k === "portal.pages" ? JSON.parse(loc[k]).map(function (x) { var y = Object.assign({}, x); delete y.seen; return y; }) : loc[k]; });
    var dm = mineSig(mdSteady(bare)), e0 = was && !was.e.gone ? was.e : null;
    return mdRecW(id).then(function (rw) {
      var e = { at: "", t: String(h.p.title || "") }, d = e0 && e0.d && e0.d.m === dm ? e0.d : null, r = e0 && e0.r && e0.r.w === rw ? e0.r : rw ? null : undefined, p = Promise.resolve();
      if (h.s) { e.s = h.s; e.w = h.w; if (h.by) e.by = h.by; }
      if (!d) p = p.then(function () { return mdSend("d-" + id, JSON.stringify({ local: loc })).then(function (f) { d = { m: dm, sig: f.sig, n: f.n }; }); });
      if (r === null) p = p.then(function () { return IN.kept("page:" + id).then(function (k) { if (!k) { r = undefined; return; } return mdSend("r-" + id, JSON.stringify(k)).then(function (f) { r = { w: rw, sig: f.sig, n: f.n }; }); }); });
      return p.then(function () {
        e.d = d; if (r) e.r = r;
        var same = e0 && mdSteady(Object.assign({}, e0, { at: "" })) === mdSteady(Object.assign({}, e, { at: "" }));
        e.at = same ? e0.at : now; D[id] = { e: e, ok: 1 };
      });
    });
  }
  // the store's index taken: each entry newer than what is in place here is put in place (a dashboard put away with another after
  // the others, so it goes with it); one that cannot be kept now waits (`ok` 0) and is tried again the next time
  function mdWrite(v, rec) {
    if (!v || typeof v !== "object" || !MD.files) return;
    var D = rec.dash = rec.dash && typeof rec.dash === "object" && !Array.isArray(rec.dash) ? rec.dash : {}, own = mdOwn(), p = Promise.resolve(), drew = false;
    Object.keys(v).sort(function (a, b) { var x = v[a] && v[a].s && !v[a].by ? 1 : 0, y = v[b] && v[b].s && !v[b].by ? 1 : 0; return x - y || (a < b ? -1 : 1); }).forEach(function (id) {
      var e = v[id], was = D[id];
      if (!/^[a-z0-9]{4,12}$/.test(id) || !e || typeof e !== "object" || typeof e.at !== "string" || !own(id)) return;
      if (was && was.ok && was.e.at >= e.at) return;
      if (e.gone && !slRead()) return;                                   // deleted for good there: here once the slides have been read, a slide may use its figures (step HF10)
      if (MD.skip[id]) { D[id] = { e: e, ok: 0 }; return; }
      p = p.then(function () { return mdPut(id, e); }).then(function () { D[id] = { e: e, ok: 1 }; drew = true; },
        function () { MD.skip[id] = 1; D[id] = { e: e, ok: 0 }; mineSay("A dashboard from your other device could not be kept in this browser yet."); });
    });
    return p.then(function () { if (drew && current === "home") PORTAL.shell.redraw("home"); });
  }
  function mdPut(id, e) {
    var live = pgList().some(function (p) { return p.id === id; }), key = shFind("data-" + id) ? "data-" + id : "page-" + id, shelf = shFind(key);
    if (e.gone) { if (shelf) shGone(key); else if (live) pgRemove(id, true); return Promise.resolve(); }
    if (!e.d || !(e.d.n >= 1)) return Promise.reject(new Error("no description"));
    if (!live && !shelf && pgRoom() <= 0) return Promise.reject(new Error("no room"));
    return Promise.all([mdTake("d-" + id, e.d), e.r ? mdRecW(id).then(function (w) { return w === e.r.w ? null : mdTake("r-" + id, e.r); }) : null]).then(function (got) {
      var desc = got[0], kept = {}; if (!desc || !desc.local || typeof desc.local !== "object") throw new Error("no description");
      if (got[1]) kept["page:" + id] = got[1];
      if (shelf) { var s = SHF.read(); s.archived = s.archived.filter(function (x) { return x.key !== key; }); s.deleted = s.deleted.filter(function (x) { return x.key !== key; }); SHF.keep(s); delete ROUTES[key]; delete pgAway[id]; }
      return wsGive({ local: desc.local, kept: kept, head: {} }, { fresh: [[id]] });
    }).then(function () {
      delete MD.rw[id];
      var p = pgList().filter(function (x) { return x.id === id; })[0]; if (!p) throw new Error("not kept");
      return IN.kept("page:" + id).then(function (k) { if (k && k.data && (k.data.rows || k.data.of)) { k.data.title = String(p.title); pagesData[id] = k.data; } pgRoute(p); });
    }).then(function () {
      if (!e.s || e.by) return; var ep = tbEntry(id); key = ep && (Array.isArray(ep.tabs) || PORTAL.sources.alone(ep)) ? "data-" + id : "page-" + id; if (!shMove(key, e.s)) return;                  // put away as on the other device, since when it was there
      var s = SHF.read(); [s.archived, s.deleted].forEach(function (l) { l.forEach(function (x) { if (x.key === key && stampOk(e.w)) x.when = e.w; }); }); SHF.keep(s);
    });
  }
  function stampOk(t) { return /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(String(t || "")); }
  var MINE = [["boards", "portal.boards"], ["plans", "portal.plans"]].map(function (x) { var s = mineLS(x[1]); return { kind: x[0], key: x[1], read: s.read, write: s.write }; })
    .concat([{ kind: "sources", key: "portal.pages", read: mineSources, write: null },
      { kind: "dashboards", key: "", read: mdRead, write: mdWrite, text: mdSteady, on: function () { return !!(MD.files && IN && WS && WS.piece && WS.give); } }]);
  function mineSig(s) { var h = 5381; s = String(s || ""); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return s.length + "." + h.toString(36); }
  function mineRec() { try { var r = JSON.parse(localStorage.getItem(MINE_REC) || "null"); return r && typeof r === "object" && r.you === shared.you && r.k && typeof r.k === "object" ? r : { you: shared.you, k: {} }; } catch (e) { return { you: shared.you, k: {} }; } }
  function mineKeep(r) { try { localStorage.setItem(MINE_REC, JSON.stringify(r)); } catch (e) {} }
  function mineSay(t) { if (mineSaid[t]) return; mineSaid[t] = 1; say(t); }
  function mineAsk(q, o) { return fetch("/api/store?" + q, Object.assign({ credentials: "same-origin" }, o || {})).then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { ok: false, status: r.status }; }); }); }
  // one kind: sent when it changed here since it was last carried (the store joins it when another device saved since), else taken
  // when the store holds a newer copy, else nothing
  function mineOne(m, at, rec) {
    var was = rec.k[m.kind] || null, txt = m.text || JSON.stringify;      // `text`: a kind's own steady text (dashboards: keys in order)
    return Promise.resolve(m.read(rec)).then(function (v) {
      var text = v == null ? "" : txt(v), sig = mineSig(text), here = !was ? !!text : sig !== was.sig;
      if (here) return mineAsk("mine=" + m.kind, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ v: v, base: was ? was.at : "" }) }).then(function (j) {
        if (!j || !j.ok) { if (j && j.status === 413) mineSay("Some of your own work is too large for your store: it stays in this browser."); return; }
        return Promise.resolve(j.joined && m.write ? m.write(j.v, rec) : null).then(function () { rec.k[m.kind] = { at: j.at, sig: j.joined && m.write ? mineSig(txt(j.v)) : sig }; });
      });
      if (!at || was && was.at === at || !m.write) return;
      return mineAsk("mine=" + m.kind).then(function (j) { if (!j || !j.ok || j.v == null) return; return Promise.resolve(m.write(j.v, rec)).then(function () { rec.k[m.kind] = { at: j.at, sig: mineSig(txt(j.v)) }; }); });
    });
  }
  function mineGo() {
    if (!mineOn || viewer() || !shared.you) return; if (mineBusy) { mineAgain = true; return; }
    mineBusy = true; var rec = mineRec();
    mineAsk("mine=stamps").then(function (j) {
      if (!j || !j.ok || !j.mine) { mineOn = false; return; }
      var st = j.stamps || {}, p = Promise.resolve();
      MD.files = j.files && j.files.part > 0 && j.files.parts > 0 ? j.files : null;
      MINE.forEach(function (m) {
        if (m.on && !m.on()) { if (m.kind === "dashboards" && pgList().some(function (x) { return mdOwn()(x.id); })) mineSay("Your dashboards stay in this browser: your store keeps no files yet."); return; }
        p = p.then(function () { return mineOne(m, st[m.kind] || "", rec); }).then(null, function () {});
      });
      return p.then(function () { mineKeep(rec); });
    }).then(null, function () {}).then(function () { mineBusy = false; if (mineAgain) { mineAgain = false; mineSoon(); } });
  }
  function mineSoon() { if (!mineOn) return; clearTimeout(mineT); mineT = setTimeout(mineGo, 3000); }
  // the store answered from its objects: carry once, then follow every change of a kind's name (the storage's one seam)
  function mineStart() {
    if (mineOn || FILE || HOSTED || viewer() || !shared.you) return; mineOn = true;
    var names = {}; MINE.forEach(function (m) { if (m.key) names[m.key] = 1; });
    // a dashboard is many names and a record: a name one of the person's dashboards was last read from (`MD.names`) or the two every
    // dashboard has is followed, never a name of the shared lists; a record of a dashboard kept or forgotten is read again and followed
    if (PORTAL.shell.stored) PORTAL.shell.stored(function (k) { if (k == null || names[k] || MD.names[k]) mineSoon(); });
    if (IN && IN.keep && IN.forget) ["keep", "forget", "restore"].forEach(function (f) { var f0 = IN[f]; if (typeof f0 !== "function") return;
      IN[f] = function (a, b) { var k = String(f === "keep" ? b : a); if (f === "restore") { MD.rw = {}; mineSoon(); } else if (/^page:/.test(k)) { delete MD.rw[k.slice(5)]; mineSoon(); } return f0.apply(IN, arguments); }; });
    mineGo();
  }
  PORTAL.shell.mine = function () { return { on: mineOn, kinds: MINE.map(function (m) { return m.kind; }) }; };
