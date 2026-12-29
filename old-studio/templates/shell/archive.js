  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: AC_KEY, acPaint, acTidy, acts, pgAway, pgOut, shared, shBack, shCan, SHF, shFind, shGone, shMove, slCarry, srcAway
  uses head.js: current, el, icon, mounted, ROUTES, SET
  uses bar.js: actIcon, barAnchor, CAN, paintBar, say
  uses views.js: offer
  uses settings.js: IN, SEC, WS
  uses documents.js: card, farAgain, farT (set), farWas, KP, pagesData, PG_MAX, pgAlone, pgDerived, pgFar, pgFresh, pgList, pgNames, pgNone, pgPut,
    pgRemove, pgRoute, secOf, srcFactory, tb, tbEntry, tbFigsGone, tbIds, tbSrc
  uses versions.js: vsStale
  uses slides.js: cvIn, cvKeep, FILE, SL_MAX, slAsk, slGet, slideList (set), slKeep, slName, slNames, slRoute, slTidy, tabWay
  uses decks.js: decks (set), DK_MAX, dkEnsure, dkFilesGone, dkGet, dkId, dkKeep, dkOf, dkThemesIn, dkTidy, dkTrail, histTell, nSaid, slErase, slPack,
    slUnpack
  uses example.js: exGone
  uses shared.js: acSnap, acStamp, shSoon, viewer, wrote
  set by shared.js: acts. Why: acts is the list of actions people wrote down. The shared store sends it with what others changed, and shared.js joins
    it here or puts the store's list in its place. Whoever takes one of the two out decides whether the actions move to shared.js, or archive.js
    offers a way to take a list from the store.
  */
  // ---- Archive and Recently deleted (the owner's observation 28e; one component for any document of the home, used by presentations
  // now). `portal.shelf` (templates/workspace.js holds what is kept and the seven days) keeps each document put away whole, as values;
  // a kind of document says here what it takes out of what is kept and how it is put back:
  //   shKind({ kind, match(key), take(key) -> { name, note, doc } (it is then out of everything kept), put(doc, key) -> true when it is
  //            back, drop(doc, key) (what a file kept for it goes: it is removed for good) })
  // Archive puts a document away for as long as the user likes (Unarchive brings it back); Delete sends it to Recently deleted for
  // seven days (Restore brings it back; "Delete now" alone asks, since it cannot be undone); what is past its seven days is removed the
  // next time the app is opened. A document put away has an address that says where it is and offers the way back.
  var SHF = WS && WS.shelf && !FILE ? WS.shelf : null, shKinds = [];
  function shKind(d) { if (d && typeof d.match === "function") shKinds.push(d); }
  function shOf(key) { return shKinds.filter(function (k) { return k.match(key); })[0] || null; }
  function shCan() { return !!SHF && !viewer(); }
  function shSl(key) { return /^(deck|slide)-/.test(String(key)); }
  function shRoute(e, state) { ROUTES[e.key] = { view: "home", own: true, shelved: state, trail: [[e.key, e.name || "A document"]] }; }
  function shFind(key) { if (!SHF) return null; var s = SHF.read(), a = s.archived.filter(function (e) { return e.key === key; })[0], d = s.deleted.filter(function (e) { return e.key === key; })[0]; return a ? { state: "archived", e: a } : d ? { state: "deleted", e: d } : null; }
  // put away: "archived" or "deleted". The document leaves what is kept first (room is made), then the shelf is written; a write the
  // browser refuses puts the document back where it was and says so
  function shMove(key, to) {
    var K = shOf(key); if (!shCan() || !K || (shSl(key) && !slAsk())) return false;
    var got = K.take(key); if (!got || !got.doc) return false;
    var s = SHF.read(), e = { key: key, kind: K.kind, name: got.name || "", note: got.note || "", when: new Date().toISOString(), doc: got.doc }; if (got.days) e.days = got.days;
    s.archived = s.archived.filter(function (x) { return x.key !== key; }); s.deleted = s.deleted.filter(function (x) { return x.key !== key; });
    s[to === "archived" ? "archived" : "deleted"].unshift(e);
    if (!SHF.keep(s)) { K.put(got.doc, key); say("This browser has no room left to put it away. Nothing was changed."); return false; }
    shRoute(e, to === "archived" ? "archived" : "deleted"); if (to !== "archived") exGone(key, true);      // a piece of the example deleted: gone here for good (observation 436)
    wrote((to === "archived" ? "Archived: " : "Moved to Recently deleted: ") + e.name); histTell();
    return true;
  }
  // what was put away, in words; a dashboard whose figures others read leaves them behind, and that is said (step CD1)
  function shWent(words, key) { var f = shFind(key); return f && f.e.doc && f.e.doc.stays ? words + ". Its figures stay in Data sources, for others read them." : words; }
  // Unarchive or Restore: back among the documents, as it was
  // (`put` -> true, or why not in words; `shWith`: the data source that came back with it, by its name, for who says that it is back)
  var shWith = "";
  function shBack(key) {
    var f = shFind(key), K = shOf(key), ok; if (!shCan() || !f || !K || (shSl(key) && !slAsk())) return false;
    delete ROUTES[key]; shWith = "";
    ok = K.put(f.e.doc, key, f.e.name); if (ok !== true) { shRoute(f.e, f.state); say(typeof ok === "string" ? ok : "It could not be brought back: this browser has no room left."); return false; }
    var s = SHF.read(); s.archived = s.archived.filter(function (x) { return x.key !== key; }); s.deleted = s.deleted.filter(function (x) { return x.key !== key; }); SHF.keep(s);
    if (f.state === "deleted") exGone(key, false);      // put back from Recently deleted: the person's again (observation 436)
    wrote((f.state === "archived" ? "Unarchived: " : "Restored: ") + f.e.name); histTell();
    return true;
  }
  // removed for good ("Delete now", and what is past its seven days)
  function shDrop(e) { var K = shOf(e.key); if (K && K.drop) { try { K.drop(e.doc, e.key); } catch (x) {} } delete ROUTES[e.key]; }
  function shGone(key) {
    var f = shFind(key); if (!shCan() || !f || !slAsk()) return false;      // whatever it is: a slide may still use its figures
    var s = SHF.read(); s.archived = s.archived.filter(function (x) { return x.key !== key; }); s.deleted = s.deleted.filter(function (x) { return x.key !== key; });
    if (!SHF.keep(s)) return false;
    shDrop(f.e); wrote("Deleted for good: " + f.e.name); histTell(); return true;
  }
  function shDay(t) { var d = new Date(t); return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric" }); }
  // the window: two parts, each with its count
  function shOpen() {
    if (!shCan()) return;
    var box = el("div", { class: "sh-box", id: "sh-box" });
    function again() { if (current === "home") PORTAL.shell.redraw("home"); paint(); }
    function row(e, state) {
      var acts = el("span", { class: "sh-acts" }), left = SHF.left(e), meta = state === "archived" ? "Archived " + shDay(e.when) : left <= 1 ? "Removed tomorrow" : left + " days left";
      function b(id, t, cls, fn) { var x = tb(t, cls, fn); x.setAttribute("data-do", id); acts.appendChild(x); return x; }
      b("back", state === "archived" ? "Unarchive" : "Restore", "", function () { if (shBack(e.key)) { say("“" + e.name + "” is back among your documents" + (shWith ? ", with its data source “" + shWith + "”." : ".")); again(); } else paint(); });
      if (state === "archived") b("delete", "Delete", "", function () { if (shBack(e.key) && shMove(e.key, "deleted")) again(); });
      else b("now", "Delete now", "bad", function () {
        card("Delete it now?", [el("p", {}, [el("b", { translate: "no", text: e.name }), el("span", { text: " is removed for good. It cannot be brought back." })])], function (shut) {
          var go = tb("Delete now", "pz-go bad", function () { shut(); if (shGone(e.key)) { say("Deleted for good."); again(); } }); go.id = "sh-now-go"; return [tb("Cancel", "", shut), go]; });
      });
      return el("li", { class: "sh-row", "data-key": e.key }, [el("span", { class: "sh-ic", "aria-hidden": "true" }, [dicNode(e.key, e.kind === "source" ? ["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6", "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"] : ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"])]), el("span", { class: "sh-t" }, [el("b", { translate: "no", text: e.name || "A document", title: e.name }), el("small", {}, [e.note ? el("span", { text: e.note }) : null, el("span", { class: "sh-when" + (state === "deleted" && left <= 1 ? " soon" : ""), text: meta })])]), acts]);
    }
    function part(id, title, list, state, none) {
      return el("section", { class: "sh-part", id: id }, [el("h3", {}, [el("span", { text: title }), el("em", { text: String(list.length) })]), list.length ? el("ul", { class: "sh-list" }, list.map(function (e) { return row(e, state); })) : el("p", { class: "sh-none", text: none })]);
    }
    function paint() {
      var s = SHF.read(); box.textContent = "";
      box.appendChild(part("sh-arch", "Archived", s.archived, "archived", "Nothing is archived. Archive puts a presentation away for as long as you like."));
      box.appendChild(part("sh-del", "Recently deleted", s.deleted, "deleted", "Nothing was deleted. What is deleted waits here for " + SHF.days + " days, a data source for " + SHF.daysOf("source") + "."));
      if (s.deleted.length) box.appendChild(el("p", { class: "sh-foot", text: s.deleted.some(function (e) { return SHF.term(e) > SHF.days; }) ? "What is deleted is removed for good after " + SHF.days + " days, a data source after " + SHF.daysOf("source") + ", the next time the app is opened." : "What is deleted is removed for good after " + SHF.days + " days, the next time the app is opened." }));
    }
    paint();
    card("Archived and recently deleted", [el("p", { text: "What you put away, and what you deleted: each can be brought back." }), box], null, { cls: "sh-card", full: { key: "shelf", id: "sh-full" } });
  }
  // a presentation of one's own (several slides, or a slide by itself): its record, its slides taken whole, its folder and its tile's icon
  // a document's icon where the shell draws it (plan step U14, observation 119): Archive and Recently deleted, and the trail's last step when
  // one was chosen; the one rule PORTAL.docicon, the icons kept under `portal.docicons`
  function dicChosen() { var raw = null; try { raw = JSON.parse(localStorage.getItem("portal.docicons") || "null"); } catch (e) { raw = null; } return PORTAL.docicon && PORTAL.icons ? PORTAL.docicon.clean(raw, PORTAL.icons.rec) : {}; }
  function dicNode(key, def) { var o = PORTAL.docicon ? PORTAL.docicon.of(dicChosen(), key, def) : { def: def }; return o.own ? PORTAL.icons.node(PORTAL.icons.settings(o.own)) : icon(o.def || def); }
  PORTAL.shell.docIcon = dicNode;
  PORTAL.shell.crumbIcon = function () {
    var cur = document.querySelector(".crumbs [aria-current]"); if (!cur) return;
    Array.prototype.forEach.call(document.querySelectorAll(".crumbs .crumb-ic"), function (n) { n.remove(); });
    if (SET || FILE) return;
    var h = (location.hash || "").slice(1), all = dicChosen(), key = all[h] ? h : all["doc-" + h] ? "doc-" + h : "";
    if (key) cur.insertBefore(el("span", { class: "crumb-ic", "aria-hidden": "true", "data-icon": all[key].ic }, [dicNode(key)]), cur.firstChild);
  };
  function dicons(fn) { try { var di = JSON.parse(localStorage.getItem("portal.docicons") || "{}") || {}; var r = fn(di); if (r !== false) { if (Object.keys(di).length) localStorage.setItem("portal.docicons", JSON.stringify(di)); else localStorage.removeItem("portal.docicons"); } } catch (e) {} }
  shKind({ kind: "presentation", match: function (k) { return /^(deck|slide)-[a-z0-9]+$/.test(String(k)); },
    take: function (key) {
      var m = /^(deck|slide)-([a-z0-9]+)$/.exec(key), d = m[1] === "deck" ? dkGet(m[2]) : null, s0 = m[1] === "slide" && !dkOf(m[2]) ? slGet(m[2]) : null; if (!d && !s0) return null;
      var ids = d ? d.slides.slice() : [s0.id], doc = { slides: ids.map(slPack).filter(Boolean), place: SEC ? SEC.kept().place[key] || "" : "" };
      if (d) doc.deck = JSON.parse(JSON.stringify(d));
      dicons(function (di) { if (!di[key]) return false; doc.icon = di[key]; delete di[key]; });
      if (d) { decks = decks.filter(function (x) { return x !== d; }); dkKeep(); }
      ids.forEach(slErase); if (SEC) SEC.drop(key);
      return { name: d ? d.title : slName(s0), note: nSaid(ids.length, "slide", "slides"), doc: doc };
    },
    put: function (doc, key) {
      var m = /^(deck|slide)-([a-z0-9]+)$/.exec(key), ids = [], was = slideList.length; if (!doc || !Array.isArray(doc.slides)) return false;
      if (slideList.length + doc.slides.length > SL_MAX || (doc.deck && decks.length >= DK_MAX)) { say("There is no room for it: this browser keeps up to " + SL_MAX + " slides and " + DK_MAX + " presentations."); return false; }
      doc.slides.forEach(function (p) { if (slUnpack(p)) ids.push(p.line.id); });
      slideList = slTidy(slideList); if (!slKeep() || (PORTAL.canvas && !cvKeep())) { ids.forEach(slErase); return false; }
      if (m[1] === "deck" && doc.deck) { decks.push(doc.deck); decks = dkTidy(decks); dkKeep(); }
      if (SEC) { if (doc.place) SEC.put(key, doc.place); else SEC.drop(key); }
      if (doc.icon) dicons(function (di) { di[key] = doc.icon; });
      slideList.forEach(slRoute); decks.forEach(dkTrail);
      return m[1] === "deck" ? !!dkGet(m[2]) : slideList.length > was || !!slGet(m[2]);
    },
    drop: function (doc, key) { var m = /^deck-([a-z0-9]+)$/.exec(key); if (m && doc && doc.deck && doc.deck.src && IN) IN.forget("deck:" + m[1]).then(null, function () {}); if (m) { dkFilesGone(m[1]); tbFigsGone(m[1]); } } });
  // a dashboard of one's own (`page-<id>`, step CS1, observation 399: "add a delete Icon on every tile"): put away, its line leaves the
  // list of pages (with the dashboards drawn from it, which cannot stand without it), its folder and its tile's icon go into the shelved
  // document; its figures stay where the page store keeps them (`page:<id>`), its tiles under its address, nothing else is touched. Put
  // back, the lines return to the list and the figures are read again (at once when it was put away in this visit). Past its seven days,
  // or "Delete now", it is removed for good by the page store's one removal (`pgRemove`), as Remove on a source's tile in the Data Factory does
  // A data source (`data-<id>`, step VS1, the point D79) goes the same way, for thirty days: with every tab of it and what drew on it
  var pgAway = {};
  // (`from`: the sources outside it that its dashboards draw from, so that it never comes back without them: step VS1b)
  function pgPack(ids, key) {
    var l = pgList(), doc = { pages: l.filter(function (x) { return ids.indexOf(x.id) >= 0; }), place: {}, icons: {} }, from = [];
    ids.forEach(function (x) { var of = (pagesData[x] || {}).of; if (of && ids.indexOf(of) < 0 && from.indexOf(of) < 0) from.push(of); }); if (from.length) doc.from = from;
    if (!pgPut(l.filter(function (x) { return ids.indexOf(x.id) < 0; }))) return null; ids.forEach(vsStale);      // the Undo of a Bring back goes with it (the hand check's F149)
    ids.forEach(function (x) {
      var k = "page-" + x, r = PORTAL.sources.route(x); if (SEC) { var pl = SEC.kept().place[k]; if (pl) doc.place[k] = pl; SEC.drop(k); }
      if (pagesData[x]) { pgAway[x] = pagesData[x]; delete pagesData[x]; } if (k !== key) delete ROUTES[k]; if (r !== key) delete ROUTES[r]; if (PORTAL.kpiLive) { delete PORTAL.kpiLive.pages[k]; delete PORTAL.kpiLive.eng[k]; }
    });
    dicons(function (di) { var hit = false; ids.forEach(function (x) { ["page-" + x, "data-" + x].forEach(function (k) { if (di[k]) { doc.icons[k] = di[k]; delete di[k]; hit = true; } }); }); return hit ? undefined : false; });
    farT++; return doc;
  }
  // the sources a dashboard draws from that are put away come back with it; "" once they stand, else why it cannot be shown
  function pgFrom(from, name) {
    var gone = false; (Array.isArray(from) ? from : []).forEach(function (id) {
      if (tbEntry(id)) return; var s = SHF.read(), e = s.deleted.concat(s.archived).filter(function (x) { return x.doc && Array.isArray(x.doc.pages) && x.doc.pages.some(function (p) { return p && p.id === id; }); })[0];
      if (e && shBack(e.key)) shWith = e.name; else if (!e) gone = true; if (!tbEntry(id)) gone = gone || "room";
    }); return gone === true ? "“" + name + "” needs its data source, which was deleted for good." : gone ? "“" + name + "” needs its data source, and there is no room to bring it back." : "";
  }
  function pgUnpack(doc, key, name) {
    if (!doc || !Array.isArray(doc.pages)) return false; var why = pgFrom(doc.from, name); if (why) return why;
    var l = pgList(), add = doc.pages.filter(function (p) { return p && /^[a-z0-9]{4,12}$/.test(String(p.id)) && p.title && !l.some(function (x) { return x.id === p.id; }); });
    if (!add.some(function (p) { return p.id === key.replace(/^(page|data)-/, ""); })) return false;
    var many = PORTAL.sources.tabs.counted(add).length;      // a source counts once, whatever its tabs
    if ((KP ? KP.room(PORTAL.sources.tabs.counted(l), PG_MAX) : PG_MAX - l.length) < many) return "There is no room for it: this browser keeps up to " + PG_MAX + " dashboards made from files. Remove one in Data sources first.";
    if (!pgPut(l.concat(add))) return false;
    var late = [], again = function () { add.forEach(function (p) { try { if (pagesData[p.id]) pgFresh(p.id, true); } catch (e) {} }); };      // what shows a chart of it elsewhere wakes it anew
    add.forEach(function (p) {
      var k = "page-" + p.id; if (SEC && doc.place && doc.place[k]) SEC.put(k, doc.place[k]);
      if (pgAway[p.id]) { pagesData[p.id] = pgAway[p.id]; delete pgAway[p.id]; }
      else if (IN && !Array.isArray(p.tabs)) late.push(IN.kept("page:" + p.id).then(function (rec) { if (rec && rec.data && (rec.data.rows || rec.data.of)) { rec.data.title = String(p.title); pagesData[p.id] = rec.data; pgRoute(p); } }, function () {}));
      pgRoute(p);
    });
    if (doc.icons && Object.keys(doc.icons).length) dicons(function (di) { Object.keys(doc.icons).forEach(function (k) { di[k] = doc.icons[k]; }); });
    again(); if (late.length) Promise.all(late).then(function () {      // read after a reload: the home was drawn before its heads were in, and is drawn anew though nothing kept has changed since (step VS1b)
      var f = []; add.forEach(function (p) { var of = (pagesData[p.id] || {}).of; if (of && !tbEntry(of)) f.push(of); }); var no = f.length ? pgFrom(f, name) : ""; if (no) say(no); else if (f.length) say("“" + name + "” is back among your documents, with its data source “" + shWith + "”.");      // put away before its source was noted with it
      again(); var h = mounted.home; if (h && h.stale) h.stale(); if (current === "home") PORTAL.shell.redraw("home"); });
    return true;
  }
  // A dashboard with a file of its own (made before step DA3d3) is its own data source. Put away while something else draws on those figures, a copy of it, a chart
  // copied or a slide, only the dashboard goes: the figures stay as a data source by themselves, so nothing that stands on its own falls with it (step CD1).
  // Remove on the data source itself takes them along, as it says (`srcWhole`)
  var srcWhole = false;
  function pgStays(id) { return !srcWhole && !pgNone(id) && !(pagesData[id] || {}).of && !pgAlone(id) && (pgDerived(id).length > 0 || pgFar(id) > 0 || PORTAL.sources.readBy(id, pagesData).length > 0); }
  function pgLeave(id, key) {
    var l = pgList(), p = l.filter(function (x) { return x.id === id; })[0], doc = { pages: [Object.assign({}, p)], place: {}, icons: {}, stays: 1 }; p.alone = true; p.left = 1; if (!pgPut(l)) return null;
    if (SEC) { var pl = SEC.kept().place[key]; if (pl) doc.place[key] = pl; SEC.drop(key); }
    dicons(function (di) { if (!di[key]) return false; doc.icons[key] = di[key]; delete di[key]; }); pgRoute(p); farT++; return doc;
  }
  function pgJoined(doc, key, name) {      // brought back: the data source it left is its own again
    var id = key.slice(5), why = pgFrom([id], name); if (why) return why; var l = pgList(), p = l.filter(function (x) { return x.id === id; })[0]; if (!p) return false;
    delete p.alone; delete p.left; if (!pgPut(l)) return false; if (SEC && doc.place && doc.place[key]) SEC.put(key, doc.place[key]); dicons(function (di) { if (!doc.icons || !doc.icons[key]) return false; di[key] = doc.icons[key]; }); pgRoute(p); farT++; return true;
  }
  // gone for good: how it was arranged stays beside the figures it left (`left` on their entry in the list), since a live tile elsewhere is read under its filters: 200 would become
  // 650 by itself (the review of CD1). What is made from those figures afterwards is read without them (`pgReads`, `pgBehind`)
  function pgDropped(doc) { if (doc && doc.stays) return; (doc && Array.isArray(doc.pages) ? doc.pages : []).forEach(function (p) { if (p && /^[a-z0-9]{4,12}$/.test(String(p.id))) { delete pgAway[p.id]; pgRemove(p.id, true); if (SEC) SEC.unfile("data-" + p.id); } }); }
  shKind({ kind: "dashboard", match: function (k) { return /^page-[a-z0-9]{4,12}$/.test(String(k)); },
    take: function (key) {
      var id = key.slice(5), p = tbEntry(id); if (!p || !pagesData[id]) return null;
      if (pgStays(id)) { var left = pgLeave(id, key); return left && { name: String(p.title), note: "Dashboard", doc: left }; }
      var own = !pagesData[id].of && !pgNone(id), doc = pgPack([id].concat(pgDerived(id)), key); return doc && { name: String(p.title), note: "Dashboard", doc: doc, days: own ? SHF.daysOf("source") : 0 };
    }, put: function (doc, key, name) { return doc && doc.stays ? pgJoined(doc, key, name) : pgUnpack(doc, key, name); }, drop: pgDropped });
  shKind({ kind: "source", match: function (k) { return /^data-[a-z0-9]{4,12}$/.test(String(k)); },
    take: function (key) {
      var sid = key.slice(5), p = tbEntry(sid), tabs = tbIds(sid), ids = [sid].concat(tabs.filter(function (t) { return t !== sid; })); if (!p || !tabs.some(function (t) { return !!pagesData[t]; })) return null;
      tabs.forEach(function (t) { pgDerived(t).forEach(function (x) { if (ids.indexOf(x) < 0) ids.push(x); }); });
      // the formulas that read it keep its names as they were last (step FS2), as when it is removed for good
      // (step WB1b) what reads its cells says #REF! from then on and is worked out again once it is put away, and again when it comes back (`farWas`: read anew by what reads it)
      tabs.forEach(function (t) { PORTAL.sources.readBy(t, pagesData).forEach(function (x) { if (ids.indexOf(x.id) < 0) pgNames(x.id, null, function () { if (x.cells && pagesData[x.id]) { farT++; farAgain(x.id); } }); }); delete farWas[t]; });
      var n = ids.filter(function (x) { var d = pagesData[x]; return d && (d.of || !pgAlone(x)); }).length, doc = pgPack(ids, key); if (!doc) return null;
      doc.pages.forEach(function (q) { exGone("page-" + q.id, true); });
      return { name: String(p.title), note: "Data source" + (n ? n === 1 ? " and 1 dashboard" : " and " + n + " dashboards" : ""), doc: doc };
    },
    put: function (doc, key, name) { var ok = pgUnpack(doc, key, name); if (ok !== true) return ok; doc.pages.forEach(function (q) { exGone("page-" + q.id, false); }); return true; }, drop: pgDropped });
  // Remove a data source: to Recently deleted. -> its place there, "" where it could not be put away (said). A source that is a dashboard's own goes as that dashboard, with its figures
  // The one way out of a page's own bin button (step VS1b; before it the page was removed for good at a second press): the way the home's three dots go, with the same Undo, which leads back to it
  function pgOut(id) {
    var back = secOf("page-" + id), key = "page-" + id, out = function (k) {
      if (k === "") return; location.hash = "#" + (back ? back[0] : "home"); setTimeout(function () { PORTAL.said.say(shWent("Moved to Recently deleted", k), { undo: function () { if (shBack(k)) location.hash = "#" + key; } }); }, 0); };
    if (!shCan()) { if (slAsk()) pgRemove(id); return; } var d = pagesData[id]; if (d && !d.of && !pgNone(id) && !pgStays(id)) srcFactory().remove(id, out); else if (shMove(key, "deleted")) out(key);
  }
  function srcAway(id) { var sid = tbSrc(id), e = tbEntry(sid), key = e && (Array.isArray(e.tabs) || pgAlone(sid)) ? "data-" + sid : "page-" + sid; srcWhole = true; try { return shMove(key, "deleted") ? key : ""; } finally { srcWhole = false; } }
  // what stood in a section by the older rule (round step R2, the owner's observations 42 and 49: "slides of one's own that sit in
  // Organization today become a presentation of their own ('My slides')"): once a workspace, every slide of one's own in no presentation
  // that was not taken out of every folder goes into a new presentation "My slides", in the order they were made, standing in no folder.
  // Nothing of a slide changes. Said in one line of the activity trail. A browser that cannot keep it tries again at its next start
  var ONE_KEY = "portal.one-place";
  function slCarry() {
    if (FILE || viewer() || !SEC) return;
    try { if (localStorage.getItem(ONE_KEY)) return; } catch (e) { return; }
    var pl = SEC.kept().place, ids = slideList.filter(function (s) { return !dkOf(s.id) && pl["slide-" + s.id] !== "none"; }).map(function (s) { return s.id; });
    if (ids.length) {
      if (decks.length >= DK_MAX) { setTimeout(function () { say("Your loose slides could not be put in a presentation of their own: this browser keeps up to " + DK_MAX + " presentations."); }, 1500); return; }
      var d = { id: dkId(), title: "My slides", slides: ids, when: new Date().toISOString(), of: {}, off: {}, sets: {} };
      ids.forEach(function (sid) { SEC.drop("slide-" + sid); });
      dkEnsure(d); decks.push(d); dkKeep();
      if (!dkGet(d.id)) return;
      SEC.put("deck-" + d.id, "none"); dkTrail(dkGet(d.id)); try { dkThemesIn(); } catch (e) {}
      wrote(nSaid(ids.length, "slide", "slides") + " that stood in a section put in a presentation of their own: My slides");
    }
    try { localStorage.setItem(ONE_KEY, "1"); } catch (e) {}
  }
  // the slides' trails and names, now that the presentations and the pages taken off are read (slides that stood loose are carried as the
  // first page is drawn, once who reads is known: slCarry in begin)
  slideList.forEach(function (s) { if (!dkOf(s.id)) slRoute(s); }); slNames();
  // as the app opens: what is past its seven days goes, and what is put away gets the address that says where it is
  (function () {
    if (!SHF) return;
    // once the slides have been read: what a presentation past its days lets go is counted by the slides that still use it
    cvIn.then(function () { var gone = []; try { gone = SHF.sweep(Date.now()); } catch (e) {}
    if (gone.length) setTimeout(function () { gone.forEach(function (e) { shDrop(e); }); wrote(gone.length === 1 ? "Removed after seven days: " + gone[0].name : "Removed after seven days: " + gone.length + " documents"); }, 0); });      // once the whole shell stands: what a kind lets go asks parts that come after this one (step VS1: its figures stayed in the browser)
    var s = SHF.read(); s.archived.forEach(function (e) { shRoute(e, "archived"); }); s.deleted.forEach(function (e) { shRoute(e, "deleted"); });
  })();
  PORTAL.shell.shelf = { said: shWent, can: shCan, kind: shKind, has: function (key) { return shCan() && !!shOf(key); }, archive: function (key) { return shMove(key, "archived"); }, remove: function (key) { return shMove(key, "deleted"); },
    restore: shBack, purge: shGone, open: shOpen, where: function (key) { var f = shFind(key); return f ? { state: f.state, kind: f.e.kind, name: f.e.name, note: f.e.note, when: f.e.when, left: SHF.left(f.e) } : null; },
    count: function () { if (!SHF) return { archived: 0, deleted: 0 }; var s = SHF.read(); return { archived: s.archived.length, deleted: s.deleted.length }; } };
  var shared = { on: false, can: false, you: "" };
  var AC_KEY = "portal.actions", acts = [], acBox = null, acTab = "action", acShow = "open";
  function acTidy(list) {
    return (Array.isArray(list) ? list : []).filter(function (a) { return a && typeof a === "object" && typeof a.text === "string" && a.text.trim(); }).slice(0, 300).map(function (a) {
      return { id: /^[a-z0-9]{4,16}$/.test(String(a.id || "")) ? String(a.id) : Math.random().toString(36).slice(2, 10), kind: a.kind === "decision" ? "decision" : "action", text: a.text.replace(/\s+/g, " ").trim().slice(0, 300), who: String(a.who || "").replace(/\s+/g, " ").trim().slice(0, 60),
        due: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(String(a.due || "")) ? String(a.due) : "", done: !!a.done, page: typeof a.page === "string" ? a.page.slice(0, 40) : "", at: /^[0-9]{4}-[0-9]{2}-[0-9]{2}/.test(String(a.at || "")) ? String(a.at).slice(0, 10) : "",
        ch: /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(String(a.ch || "")) ? String(a.ch) : "", by: String(a.by || "").slice(0, 80) };
    });
  }
  try { acts = acTidy(FILE ? (JSON.parse(document.getElementById("fp-data").textContent || "{}").actions) : JSON.parse(localStorage.getItem(AC_KEY) || "[]")); } catch (e) { acts = []; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function acLate(a) { return a.kind === "action" && !a.done && a.due && a.due < today(); }
  function acKeep() { if (!FILE && typeof acStamp === "function") acStamp(); if (!FILE) try { localStorage.setItem(AC_KEY, JSON.stringify(acts)); } catch (e) {} acPaint(); if (PORTAL.shell.trail) PORTAL.shell.trail("Actions and decisions changed"); if (!FILE) shSoon(); }
  tabWay(AC_KEY, { now: function () { return acts; }, clean: acTidy, take: function (v) { acts = acTidy(v); if (typeof acSnap === "function") acSnap(); } }, function () { acPaint(); });      // another tab's (step HF13)
  function acPaint() {
    var open = acts.filter(function (a) { return a.kind === "action" && !a.done; }), late = open.filter(acLate).length;
    actIcon.lastChild.textContent = open.length ? String(open.length) : ""; actIcon.classList.toggle("r", !!late); actIcon.classList.toggle("on", !!acBox);
    actIcon.title = "Actions and decisions" + (open.length ? ": " + open.length + " open" + (late ? ", " + late + " overdue" : "") : "");
    if (acBox) acBox._draw();
  }
  function acDay(d) { var p = d.split("-"); return +p[2] + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+p[1] - 1] + (p[0] !== String(new Date().getFullYear()) ? " " + p[0] : ""); }
  function acShut() { if (acBox) { PORTAL.away.done(acBox); acBox.remove(); acBox = null; acPaint(); } }
  function acOpen() {
    if (acBox) { acShut(); return; } shSoon();
    var body = el("div", { class: "ac-list" }), text = el("input", { type: "text", id: "ac-text", maxlength: "300", "aria-label": "What" }), who = el("input", { type: "text", id: "ac-who", maxlength: "60", placeholder: "Who", "aria-label": "Who" }), due = el("input", { type: "date", id: "ac-due", "aria-label": "By when" });
    var add = el("button", { type: "button", class: "tb pz-go", id: "ac-add", text: "Add" }), tabs = el("div", { class: "seg ac-seg", role: "tablist" }), shows = el("div", { class: "seg ac-seg" }), foot = el("div", { class: "ac-foot" });
    var shut = el("button", { type: "button", class: "ib", title: "Close", "aria-label": "Close" }, [icon(["M6 6l12 12", "M18 6L6 18"])]); shut.addEventListener("click", acShut);
    var form = el("div", { class: "ac-form" }, [text, who, due, add]);
    function segB(box, key, label, get, set) { var b = el("button", { type: "button", class: "seg-b", "data-k": key, text: label }); b.addEventListener("click", function () { set(key); draw(); }); box.appendChild(b); return b; }
    segB(tabs, "action", "Actions", null, function (k) { acTab = k; }); segB(tabs, "decision", "Decisions", null, function (k) { acTab = k; });
    [["open", "Open"], ["done", "Done"], ["all", "All"]].forEach(function (x) { segB(shows, x[0], x[1], null, function (k) { acShow = k; }); });
    function put() {
      var t = text.value.replace(/\s+/g, " ").trim(); if (!t) { text.focus(); return; }
      if (acts.length >= 300 && !(PORTAL.shell.shared && PORTAL.shell.shared().objects)) { say("The log holds up to 300 lines. Remove some first."); return; }
      var h0 = (location.hash || "").replace(/^#/, "");
      acts.unshift(acTidy([{ kind: acTab, text: t, who: who.value, due: acTab === "action" ? due.value : "", page: ROUTES[h0] ? h0 : "", at: today() }])[0]); text.value = ""; acKeep(); text.focus();
    }
    add.addEventListener("click", put); [text, who, due].forEach(function (i) { i.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); put(); } }); });
    function draw() {
      Array.prototype.forEach.call(tabs.children, function (b) { b.classList.toggle("on", b.getAttribute("data-k") === acTab); });
      Array.prototype.forEach.call(shows.children, function (b) { b.classList.toggle("on", b.getAttribute("data-k") === acShow); });
      shows.hidden = acTab !== "action"; due.hidden = acTab !== "action"; form.hidden = FILE; text.placeholder = acTab === "action" ? "An action: what is to be done" : "A decision: what was decided";
      var list = acts.filter(function (a) { return a.kind === acTab && (acTab !== "action" || acShow === "all" || (acShow === "done") === a.done); });
      if (acTab === "action") list.sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0) || (a.due || "9999").localeCompare(b.due || "9999"); });
      body.textContent = "";
      if (!list.length) body.appendChild(el("p", { class: "ac-none", text: acTab === "action" ? (acShow === "done" ? "Nothing is done yet." : acts.some(function (a) { return a.kind === "action"; }) ? "Nothing open. Everything is done." : "No actions yet. Write what is to be done, who does it and by when.") : "No decisions yet. Write what was decided; the day and the page are kept with it." }));
      list.forEach(function (a) {
        var tick = a.kind === "action" ? el("button", { type: "button", class: "ac-tick" + (a.done ? " on" : ""), role: "checkbox", "aria-checked": a.done ? "true" : "false", "aria-label": (a.done ? "Open again: " : "Done: ") + a.text, title: a.done ? "Open it again" : "Mark as done" }, [icon(["M5 12l5 5 9-10"])]) : el("span", { class: "ac-dot", "aria-hidden": "true" });
        var meta = [a.who, a.kind === "action" && a.due ? (acLate(a) ? "overdue since " : "by ") + acDay(a.due) : "", a.kind === "decision" && a.at ? acDay(a.at) : ""].filter(Boolean).join(" \u00b7 ");
        var where = a.page && ROUTES[a.page] ? el("a", { class: "ac-page", href: "#" + a.page, text: PORTAL.shell.title(a.page) }) : null;
        var rm = FILE ? null : el("button", { type: "button", class: "ac-x", title: "Remove", "aria-label": "Remove: " + a.text, text: "\u00d7" });
        var row = el("div", { class: "ac-row" + (a.done ? " done" : "") + (acLate(a) ? " late" : "") }, [tick, el("div", { class: "ac-t" }, [el("b", { text: a.text }), el("small", {}, [meta ? el("span", { text: meta }) : null, where])]), rm]);
        if (a.kind === "action" && !FILE) tick.addEventListener("click", function () { a.done = !a.done; acKeep(); }); else if (a.kind === "action") tick.disabled = true;
        if (rm) rm.addEventListener("click", function () { acts = acts.filter(function (x) { return x !== a; }); acKeep(); });
        if (where) where.addEventListener("click", acShut);
        body.appendChild(row);
      });
      foot.textContent = "";
      var xl = el("button", { type: "button", class: "tb", id: "ac-xlsx", text: "Download as Excel" }); xl.disabled = !acts.length;
      xl.addEventListener("click", function () {
        if (!PORTAL.sheet) return;
        PORTAL.sheet({ offer: offer }, PORTAL.company.productShort + "-actions-and-decisions", "Actions and decisions", ["Kind", "What", "Who", "By when", "Status", "Page", "Written on"], acts.map(function (a) { return [a.kind === "action" ? "Action" : "Decision", a.text, a.who, a.due, a.kind === "action" ? (a.done ? "Done" : acLate(a) ? "Overdue" : "Open") : "", a.page && ROUTES[a.page] ? PORTAL.shell.title(a.page) : "", a.at]; }));
      });
      var SHs = PORTAL.shell.shared ? PORTAL.shell.shared() : null;
      if (SHs && SHs.more) { var older = el("button", { type: "button", class: "tb", id: "ac-older", text: "Show older ones" }); older.addEventListener("click", function () { older.disabled = true; SHs.older().then(draw); }); foot.appendChild(older); }      // the store keeps every action; the latest 300 show first (step SC-store)
      foot.appendChild(xl); foot.appendChild(el("small", { text: FILE ? "As they stood when this file was downloaded." : shared.on ? "Shared with everyone who signs in to the app. A downloaded portal carries them too." : "Kept in this browser. A downloaded portal carries them; Excel shares them." }));
    }
    acBox = el("aside", { class: "ac-box", role: "dialog", "aria-label": "Actions and decisions" }, [el("div", { class: "ac-head" }, [el("b", { text: "Actions and decisions" }), shut]), el("div", { class: "ac-bar" }, [tabs, shows]), form, body, foot]);
    acBox._draw = draw; document.body.appendChild(acBox); acPaint(); PORTAL.away.open(acBox, { by: [actIcon, barAnchor(actIcon)], shut: acShut }); if (!FILE) setTimeout(function () { try { text.focus(); } catch (e) {} }, 60);      // a press elsewhere or on another key shuts it (observation 451)
  }
  actIcon.addEventListener("click", acOpen);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && acBox) acShut(); });
  PORTAL.shell.actions = { list: function () { return acts.slice(); }, open: acOpen, late: function () { return acts.filter(acLate).length; } };
  acPaint(); CAN.actions = !(FILE && !acts.length); paintBar();
  // ---- a saved view reached from elsewhere. Views and bookmarks are one thing (the owner's decision of 4 December): a view of
  // a page keeps its tiles, its filters, its tab and what it is compared with under a name, and is kept by the engine with the
  // page's arrangement (portal.widgets). The shell only lists them for a slide's Link component ("bm-<id>") and opens one: its
  // page afresh with that state, the same way a page opens with its starred view. Bookmarks kept before (portal.bookmarks) are
  // handed to their page's engine, which keeps each as a view under the same id. Not in a downloaded file.
  var BM_KEY = "portal.bookmarks", BM_GO = "portal.bm-go", bms = [], bmPend = null, BM_ID = /^[a-z0-9]{4,12}$/;
  try { bms = (JSON.parse(FILE ? "[]" : localStorage.getItem(BM_KEY) || "[]") || []).filter(function (b) { return b && BM_ID.test(String(b.id)) && typeof b.name === "string" && typeof b.at === "string" && b.at.charAt(0) === "#"; }).slice(0, 60); } catch (e) { bms = []; }
  try { bmPend = JSON.parse(sessionStorage.getItem(BM_GO) || "null"); sessionStorage.removeItem(BM_GO); if (bmPend && (typeof bmPend !== "object" || bmPend.at !== location.hash)) bmPend = null; } catch (e) { bmPend = null; }
  function bmPut() { try { localStorage.setItem(BM_KEY, JSON.stringify(bms)); } catch (e) {} }
  function bmList() {
    if (FILE) return [];
    var out = [];
    try {
      var all = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {};
      Object.keys(all).forEach(function (k) {
        var p = all[k]; if (!p || typeof p !== "object" || !Array.isArray(p.views) || typeof p.at !== "string" || p.at.charAt(0) !== "#") return;
        p.views.forEach(function (v) { if (v && BM_ID.test(String(v.id))) out.push({ id: v.id, vid: v.id, name: String(v.name || ""), at: p.at, key: String(p.key || ""), page: String(p.page || ""), eng: k, now: v.st ? v.f || null : null, tab: v.st ? v.tab || "" : "" }); });
      });
    } catch (e) {}
    return out.concat(bms);
  }
  function bmGo(id) {
    var b = bmList().filter(function (x) { return x.id === id; })[0]; if (!b) { say("This saved view is no longer in this browser."); return false; }
    try { sessionStorage.setItem(BM_GO, JSON.stringify(b)); } catch (e) {}
    location.hash = b.at; location.reload(); return true;
  }
  window.addEventListener("hashchange", function () { var m = /^#bm-([a-z0-9]{4,12})$/.exec(location.hash || ""); if (m && !bmGo(m[1])) history.back(); });
  PORTAL.shell.bookmarks = { can: !FILE, list: bmList, go: bmGo,
    legacy: function (eng) { var mine = bms.filter(function (b) { return b.eng === eng; }); if (mine.length) { bms = bms.filter(function (b) { return b.eng !== eng; }); bmPut(); } return mine; },
    // the state a page opens with after a view was chosen from elsewhere: its filters (as saved filters are given) and what its engine keeps
    filters: function (key) { return bmPend && (bmPend.key === key || bmPend.eng === key) ? bmPend.now || { months: [], F: {} } : null; },
    engine: function (eng) { return bmPend && bmPend.eng === eng ? { tab: bmPend.tab || "", vid: bmPend.vid || "" } : null; } };
  // ---- keyboard shortcuts and help (the owner ticked "command palette and shortcuts"; the command list went with the search the
  // owner removed on 4 December; the first-visit tour was deleted from the codebase by step CS1, observation 397). "?" opens Help
  // (the shortcuts, and what each tool is for). Not in a downloaded file.
  var helpBox = null, gKey = 0;
  function shown(id) { var b = document.getElementById(id); return b && !b.hidden && b.offsetParent !== null && !b.disabled ? b : null; }
  var KEYS = [["?", "Help and these shortcuts"], ["G then H", "Front page"], ["T", "Switch light and dark"], ["Esc", "Close a window, or leave a presentation"]];
  var KEYS2 = [["→ or Space", "Next slide, or the next tile of a slide"], ["←", "Previous"], ["F", "Full screen"], ["P", "Play and pause"], ["B", "Build steps"], ["C", "Captions"], ["N", "Notes for the speaker"], ["D", "Draw on the slide"], ["+ and −", "Slide text larger and smaller"], ["Home, End", "First and last slide"], ["A number, then Enter", "The slide of that number"]];
  // in a sheet of cells (step TE2a); on a Mac Cmd stands for Ctrl
  var KEYS3 = [["Alt + Enter", "A new line in the cell"], ["Alt + =", "A sum of the figures over the cell, beside it, or chosen"], ["Ctrl + arrows", "To the end of the data; with Shift, choosing on the way"], ["Home, End", "The row's first and last cell; with Ctrl, the sheet's"], ["Page Up, Page Down", "A screen up or down"], ["Ctrl + A", "The table; again, the whole sheet"], ["Ctrl + Space", "The whole column"], ["Shift + Space", "The whole row"], ["Ctrl + a click", "One more range, column or row"], ["F2", "Edit the cell where it stands"], ["Enter", "Down; after a run of Tabs, back under its first cell"], ["Delete", "Clear what is chosen"], ["Ctrl + D, Ctrl + R", "Fill down, fill to the right"], ["Ctrl + C, X, V", "Copy, cut and paste, with formulas and looks"], ["Ctrl + F", "Find in the cells"], ["Ctrl + H", "Find and replace"], ["Ctrl + ;", "Today's date"], ["Ctrl + Z, Ctrl + Y", "Undo and redo"], ["Esc", "Give a cell its words back, or let a copy go"]];
  var TOPICS = [["Filter by a click", "A click on any bar, slice, row or figure filters the whole page; the same click again, or its chip on top, releases it. The save icon keeps a page's filters for next time."],
    ["Read the figures", "In the bar on a page of KPIs: Saved views (tiles, filters and tab under a name; the star marks the view the page opens with), About this data (what is off in it, what each measure and grouping means) and rows or a free canvas. The count of lines beside the filters opens them."],
    ["Make it yours", "The plus adds a KPI. A tile can be dragged, sized, given a tab and sent to any dashboard of the home. The pencil arranges a page or changes its texts."],
    ["Bring your own data", "With New, any spreadsheet or CSV file becomes a data source of your own, and a dashboard is made from it."],
    ["Present and share", "Present shows a page as a slide, with build steps, auto-play, captions and notes. Download gives HTML, PowerPoint, PDF or Excel."]];
  function helpShut() { if (helpBox) helpBox.close(); }
  // the Help's book arrives after the shell (plan step PF6b): asked before it has, the manual opens as soon as it stands (PORTAL.late.ask, step WL1)
  function helpOpen(id) { PORTAL.late.ask("shell-help", function () { helpNow(id); }); }
  function helpNow(id) {
    if (PORTAL.helpview && !FILE) { PORTAL.helpview.open(typeof id === "string" ? id : undefined, PORTAL.shell.bar && PORTAL.shell.bar.kind ? PORTAL.shell.bar.kind() : ""); return; }      // the manual (plan step H1); a downloaded file keeps the keys' window below
    helpShut();
    function keys(list) { return el("dl", { class: "hp-keys" }, list.reduce(function (a, k) { return a.concat([el("dt", {}, k[0].split(" then ").reduce(function (x, p, i) { return x.concat(i ? [el("span", { text: "then" })] : [], [el("kbd", { text: p })]); }, [])), el("dd", { text: k[1] })]); }, [])); }
    helpBox = PORTAL.win.open({ cls: "hp-card", x: "help-x", title: "Help", line: "What each tool is for, and the keys.", full: { key: "help", id: "help-full" }, closed: function () { helpBox = null; }, body: [
        el("div", { class: "hp-topics" }, TOPICS.map(function (t) { return el("div", { class: "hp-topic" }, [el("b", { text: t[0] }), el("p", { text: t[1] })]); })),
        el("div", { class: "hp-cols" }, [el("div", {}, [el("h3", { text: "Keys, anywhere" }), keys(KEYS)]), el("div", {}, [el("h3", { text: "Keys, while presenting" }), keys(KEYS2)])])] });
    helpBox.x.focus();
  }
  PORTAL.shell.keys = { any: KEYS, show: KEYS2, sheet: KEYS3, topics: TOPICS, slide: function () { return PORTAL.slideKeys ? PORTAL.slideKeys.SHOWN : []; } };      // the manual's page "Keyboard shortcuts" shows the same lists (plan step H1)
  PORTAL.shell.help = helpOpen;
  document.addEventListener("keydown", function (e) {
    var t = (e.composedPath ? e.composedPath()[0] : e.target) || {}, tag = (t.tagName || "").toLowerCase(), typing = tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable;
    if (e.key === "Escape") return;
    if (e.key === "F1" && (PORTAL.helpview || PORTAL.late.comes("shell-help")) && !FILE && !PORTAL.presenting()) { e.preventDefault(); helpOpen(); return; }      // F1 opens the manual from anywhere, also while typing (plan step H1)
    if (!typing && (e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "a") e.preventDefault();      // Ctrl+A chooses things where there are some (a sheet, a slide edited); read or presented it never marks the app's words (step FX30), nor in a downloaded file
    if (typing || e.ctrlKey || e.metaKey || e.altKey || PORTAL.presenting() || document.querySelector(".pz-back, .menu")) return;
    var k = e.key.toLowerCase();
    if (e.key === "?") { e.preventDefault(); helpOpen(); return; }
    if (gKey && Date.now() - gKey < 1500) {
      gKey = 0;
      if (k === "h" && ROUTES.home && !SET) { e.preventDefault(); location.hash = "#home"; } return;
    }
    if (k === "g") { gKey = Date.now(); return; }
    if (k === "t" && shown("portal-theme")) { e.preventDefault(); shown("portal-theme").click(); }
  });
