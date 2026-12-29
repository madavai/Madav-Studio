  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: srcConnect, WT, wtAllow, wtCan, wtChosen, wtCoarse, wtFirst, wtFrom, wtGet, wtHandles, wtKeep, wtLine, wtLines, wtMeet, wtMove, wtPut,
    wtRepaint, wtSay, wtShow, wtTitle, wtTrail, wtWaitPaint
  uses head.js: el, icon
  uses bar.js: barAnchor, say
  uses settings.js: IN
  uses documents.js: addSaid, newSaid, outSaid, pagesData, pagesIn, pgAsks, pgBase, pgDrawn, pgEdited, pgFail, pgFormulasFile, pgFormulasNew, pgList,
    pgOne, pgRefresh, pgSaid, pgSave, pgShape, tb, tbAfter, tbAt, tbEntry, tbFresh, tbHas, tbIds, tbKeepAll, tbMeet, tbPut, tbSrc, tbThen, tbWhere,
    tooBig, turnSaid, turnsSaid
  uses drive.js: DR, drCheck, drOf, wtWay
  uses shared.js: wrote
  */
  // ---- a source watches a folder (plan step U12; the owner's observation 101: "a notification that a new file has been added, and the
  // user confirms it... Also... autopilot"). The rules are values in templates/watch.js (PORTAL.watch: which file is newer, what is told,
  // what autopilot does, Replace or Add, what a browser without folder access is offered); this part only lists the folder with the
  // browser's own folder access, reads the file the rules pick by the source's own reader (as Newer file does) and draws what they say.
  // As the computer's user, never as an app: the page reads the folder a cloud drive's own program keeps on the disk, so nothing is
  // registered, no sign-in window opens and no approval is asked. The folder and the data stay in this browser (`portal.watch`, a name of
  // LOCAL; the folder's handle in a small store of its own, never in a backup).
  var WT = PORTAL.watch, WT_KEY = "portal.watch", WT_DB = "portal-watch", wtHandles = {}, wtWait = {}, wtAllow = {}, wtUndo = {};
  function wtAll() { try { return WT.sound(JSON.parse(localStorage.getItem(WT_KEY) || "{}")); } catch (e) { return {}; } }
  function wtGet(id) { return WT ? wtAll()[id] || null : null; }
  function wtPut(id, w) { var a = wtAll(); if (w) a[id] = w; else delete a[id]; try { localStorage.setItem(WT_KEY, JSON.stringify(WT.sound(a))); } catch (e) {} }
  function wtDb(mode, fn) {
    return PORTAL.dbOpen(WT_DB, ["h"]).then(function (o) {
      return new Promise(function (ok, no) { var t = o.d.transaction("h", mode), r = fn(t.objectStore("h")); t.oncomplete = function () { ok(r && r.result); }; t.onerror = t.onabort = function () { no(t.error); }; });
    });
  }
  function wtHandle(id) { return wtHandles[id] ? Promise.resolve(wtHandles[id]) : wtDb("readonly", function (s) { return s.get(id); }).then(function (h) { if (h) wtHandles[id] = h; return h || null; }, function () { return null; }); }
  function wtKeep(id, h) { if (h) wtHandles[id] = h; else delete wtHandles[id]; return wtDb("readwrite", function (s) { return h ? s.put(h, id) : s.delete(id); }).then(null, function () {}); }
  function wtTitle(id) { var p = pgList().filter(function (x) { return x.id === id; })[0]; return p ? p.title : ""; }
  function wtTrail(id) { return "page-" + id; }
  // a source's Upload, Folder and Drive, each acting at once through the one engine (step OL-4; since CS1, observations 395 and 398, with
  // no window): its newer file uploaded, a folder watched, a drive's file followed
  function wtFirst(id) {
    var p = pgList().filter(function (x) { return x.id === id; })[0] || {}; return { key: "", name: p.file || "", when: Date.parse(p.when) || 0, at: 0 };
  }
  // where a source opens: its first tab where it has several (step MS1a)
  function wtOpen(id) { location.hash = tbWhere(id); }
  function wtHere(id) { return tbAt(id); }
  function wtCoarse() { try { return matchMedia("(pointer: coarse)").matches && !matchMedia("(pointer: fine)").matches; } catch (e) { return false; } }
  function wtCan(id) {
    return !!(WT && IN && IN.page && tbHas(id) && PORTAL.shell.pages && PORTAL.shell.pages.can());      // by the source's own id: its owner's where it has several tabs (step MS1a)
  }
  // what waits for a watched source: "file" a newer file to confirm, "allow" a folder to allow again, "sign" a drive to sign in to again. Since step CL7
  // (the bell that listed them is out of the code) it is said first in the source's watch line, on its tile and its card About, and the source's one
  // menu has the act for it; `wtNow` is the watch as kept with what waits now (never kept), `wtWaitPaint` draws the line again where the Data Factory shows it
  function wtWaits(id) { return wtAllow[id] ? ((wtGet(id) || {}).via ? "sign" : "allow") : wtWait[id] ? "file" : ""; }
  function wtNow(id) { var w = wtGet(id), k = w ? wtWaits(id) : ""; return k ? Object.assign({}, w, { wait: k }) : w; }
  // the home drawn again where it shows the data sources: under their own kind and under All (F222), the folder open staying open
  function wtHome() { if (PORTAL.docsAgain && /^#?(home)?$/.test(location.hash)) PORTAL.docsAgain(); }
  function wtWaitPaint() { try { if (PORTAL.dataAgain) PORTAL.dataAgain(true); wtHome(); } catch (e) {} }
  function wtUseNow(id) { var p = wtWait[id]; if (p && !wtAsks(id)) wtUse(id, p.r, p.got, false).then(function () { wtSay(id, { title: "Used: " + p.r.file.name, line: p.t.line.replace(/ · it would (be added to|take the place of) the data$/, ""), said: p.got.left, acts: ["undo", "close"] }, "ok"); }); }
  function wtRepaint() { try { if (PORTAL.sheetAgain && /^#page-/.test(location.hash)) PORTAL.sheetAgain(location.hash.slice(1)); if (PORTAL.dataAgain) PORTAL.dataAgain(); wtHome(); } catch (e) {} }      // the Data Factory on the home shows a watch's line too (step DA3b2)
  // Folder: the device's folder chooser at once (observation 395); where no folder can be watched the control stays greyed, its reason
  // on hover and on a tap (`wtWays`). The folder chosen is handed here with the source's own Replace or Add (`wtRule`, the watch's menu)
  function wtStart(id0) { var id = tbSrc(pgBase(id0)); if (!wtCan(id)) return; var f = wtWays().fold; if (!f.ok) { say(f.why); return; } pgRefresh(id, "fold"); }
  // what a source's Folder and Drive are in this browser, by the one engine (PORTAL.bringin.can): Folder always in its place (greyed with its
  // reason where it cannot act); Drive beside it where a drive is set up, or, greyed with its reason, where no folder can be watched
  // (asked for a surface: a data source's own page asks for "data", step DA3c2; every other place a dashboard's)
  function wtWays(where) {
    var at = where === "data" ? "data" : "dashboards", B = PORTAL.bringin, f = B ? B.can("fold", at) : { on: false, ok: false, why: "" }, d = B && DR ? B.can("drive", at) : { on: false, ok: false, why: "" };
    var tip = "Choose this source's file in your drive's own sign-in window: it is told, or used by autopilot, each time it is saved again";
    return { fold: { show: !!f.on, ok: !!f.ok, why: f.why || "" }, drive: { show: !!(d.on && DR && (d.ok || !f.ok)), ok: !!d.ok, why: d.ok ? "" : d.why || "", tip: d.ok ? tip : d.why || "" } };
  }
  // Replace or Add when a newer file arrives (or the drive's file is saved again): one setting per source, kept with its watch
  // (`portal.watch`, `rule`), changed at any time in the watch's menu (observation 395; step DA3b2: `wtMenu`); a page's own controls follow it
  function wtRule(id, v) {
    var w = wtGet(id); if (!w) return "replace";
    if (v === "replace" || v === "add") { if (w.rule !== v) { w.rule = v; wtPut(id, w); wrote((v === "add" ? "A newer file is added to the data of " : "A newer file replaces the data of ") + wtTitle(id), wtTrail(id)); } }
    return w.rule === "add" ? "add" : "replace";
  }
  function wtChosen(id, h, rule) {
    wtPut(id, { on: true, folder: h.name, auto: false, rule: rule === "add" ? "add" : "replace", last: wtFirst(id), skip: [] });
    wtKeep(id, h); wrote("A folder is watched for " + wtTitle(id) + ": " + h.name, wtTrail(id));
    wtRepaint(); wtCheck(id, true);
  }
  // a dashboard made from a folder's or a drive's file stays connected to it (step OL-4): watched or followed from then on by U12's rules
  function srcConnect(id, via) {
    if (!via || !WT || !wtCan(id)) return;
    if (via.way === "fold" && via.handle) { wtPut(id, { on: true, folder: via.handle.name, auto: false, rule: "replace", last: wtFirst(id), skip: [] }); wtKeep(id, via.handle); wrote("A folder is watched for " + wtTitle(id) + ": " + via.handle.name, wtTrail(id)); wtRepaint(); }
    else if (via.way === "drive" && via.via) { wtPut(id, { on: true, folder: via.folder || "", auto: false, rule: "replace", last: wtFirst(id), skip: [], via: via.via }); wtKeep(id, null); wrote("A file in a drive is followed for " + wtTitle(id) + ": " + (via.folder || ""), wtTrail(id)); wtRepaint(); }
  }
  function wtStop(id) {
    delete wtWait[id]; delete wtAllow[id]; delete wtUndo[id]; var w = wtGet(id);
    wtPut(id, null); wtKeep(id, null); wtGone(id);
    if (w) wrote("Stopped watching " + w.folder + " for " + wtTitle(id), wtTrail(id));
    wtRepaint();
  }
  function wtAuto(id, on) {
    var w = wtGet(id); if (!w) return; w.auto = !!on; wtPut(id, w); wrote("Autopilot " + (on ? "on" : "off") + " for " + wtTitle(id), wtTrail(id));
    var p = wtWait[id]; if (on && p && !wtAsks(id)) wtUse(id, p.r, p.got, true).then(function () { wtSay(id, Object.assign(WT.tell(w, p.r.file, p.got), { said: p.got.left })); });
    wtRepaint();
  }
  // the folder's entries are listed by the one Bring in component (PORTAL.bringin.list: name, when saved and size); what a browser
  // that cannot open a folder is told is U12's own words, handed to the window
  if (PORTAL.bringin && WT) PORTAL.bringin.seam.folder = { offer: function (o) { return WT.offer({ picker: typeof window.showDirectoryPicker === "function", coarse: wtCoarse(), refused: !!(o && o.refused) }); } };
  function wtAllowed(h, byHand) {
    if (!h.queryPermission) return Promise.resolve(true);
    return Promise.resolve(h.queryPermission({ mode: "read" })).then(function (s) {
      if (s === "granted") return true;
      return byHand && h.requestPermission ? Promise.resolve(h.requestPermission({ mode: "read" })).then(function (x) { return x === "granted"; }) : false;
    }, function () { return false; });
  }
  // the file the rules picked, read by the source's own reader and rule (Replace or Add), as Newer file reads it
  // `heads` (step HF3): which line holds the names, by the sheet's name, where the source's page was asked. A file two lines of which may hold them, not answered by the line the source keeps, is handed back as a
  // question, `asks` { q: the reader's `notes.names`, sheet }: nothing of it is used, replaced or added before it is answered
  function wtRead(id, f, heads) {
    return Promise.resolve(tbThen(id, function () { return (tbEntry(id) || {}).tabs ? wtReadTabs(id, f, heads) : wtReadOwn(id, f, heads); })).then(null, function (e) { return { error: (e && e.message) || "The file could not be read." }; });      // the source's rows are read first (step DA3p2b): the file is aligned to them
  }
  // a source of several tabs (step MS1a): every tab that finds its sheet by name is refreshed, by the one plan a file by hand gets
  // (`tbMeet`); a renamed sheet and a new one are never taken by a folder: the notice says that they wait for Upload
  function wtAsksOf(got) { var q = got.notes && got.notes.names; return q && q.others ? { q: q, sheet: got.sheet || "" } : null; }
  function wtReadTabs(id, f, heads) {
    var w = wtGet(id);
    return tbMeet(id, function (map) { return PORTAL.sources.sheets(f.name, f, map); }, heads).then(function (M) {
      var same = M.parts.filter(function (x) { return !x.asked; }), rule = WT.how(w, true), rows = 0, tabs; if (!same.length) return { error: "No sheet of this file has the name of a tab." };
      var open = same.filter(function (x) { return !(heads && (x.got.sheet || "") in heads) && wtAsksOf(x.got); })[0]; if (open) return { asks: wtAsksOf(open.got), span: WT.span(open.got.data), unread: turnsSaid(open.t.d, wtAsksOf(open.got).q) };
      var turned = "", unread = []; try { tabs = same.map(function (x) { var d = x.al.data; unread = unread.concat(turnSaid(x.t.d, wtAsksOf(x.got) && x.got.notes.names), newSaid(x.t.d, d, true)); if (rule === "add") { unread = unread.concat(addSaid(x.t.d, d).unread); d = IN.page.add(x.t.d, d); } d.title = x.t.d.title; rows += x.got.data.rows.length; return { id: x.t.id, d: d }; });
        pgFormulasFile(tabs.length ? tbSrc(tabs[0].id) : "", same.map(function (x, i) { return { id: x.t.id, d: tabs[i].d, got: x.got, old: x.t.d, fresh: x.al.data.rows.length }; }), [], rule === "add"); same.forEach(function (x, i) { turned = turned || PORTAL.sources.tongueSaid(x.t.d, tabs[i].d); });      // the file's sheets at once: a formula of one reads another's tab (step WB1b)
      } catch (e) { return { error: "It could not be joined to the data showing." }; }
      var sp = WT.span(same[0].got.data), n = M.fresh.length + M.plan.asked.length; sp.rows = rows;
      // what stays out of it (step RD1, decision 10154; `outSaid`): said when the file is found and again once it is used, by hand and by autopilot
      var left = n ? [(n === 1 ? "1 sheet of this file is no tab yet" : n + " sheets of this file are no tabs yet") + ": Upload the file by hand to add " + (n === 1 ? "it." : "them.")] : [];
      same.forEach(function (x) { outSaid(IN.page.left([], x.got), same.length > 1 ? x.t.name : "").forEach(function (t) { if (left.indexOf(t) < 0) left.push(t); }); });
      outSaid(IN.page.left([], { notes: { values: ((M.all[0] || {}).notes || {}).values } })).forEach(function (t) { if (!same.some(function (x) { return x.at === 0; })) left.push(t); });      // the values beside a file's lists stand with its first list, which may be no tab here
      return { tabs: tabs, M: M, met: same, span: sp, turned: turned, unread: unread, left: left };
    }, function (e) {
      if (e && (e.name === "NotReadableError" || e.name === "NotFoundError")) return { online: true };
      var m = e && e.unreadable ? e.message : tooBig(e); return { error: m && m !== "[object Object]" && !/^Error/.test(m) ? m : "The file could not be read." };
    });
  }
  function wtReadOwn(id, f, heads) {
    var old = pagesData[id], w = wtGet(id), map = { kinds: old.kinds, names: old.names, bides: IN.page.bides(old), line: old.source.line }, by = {}; Object.keys(heads || {}).forEach(function (k) { by[k] = Object.assign({}, map, { head: heads[k] }); });
    return PORTAL.sources.sheets(f.name, f, heads ? Object.assign({ by: by }, map) : map).then(function (all) {
      var good = all.filter(function (o) { return o.data; }), same = good.filter(function (o) { return old.source.sheet && o.sheet === old.source.sheet; })[0], got = same || good[0], asks = !(heads && (got.sheet || "") in heads) && wtAsksOf(got); if (asks) return { asks: asks, span: WT.span(got.data), unread: turnsSaid(old, asks.q) };
      var al = IN.page.align(old, got.data, false, got.notes), d = al.data, rule = WT.how(w, true), unread = turnSaid(old, wtAsksOf(got) && got.notes.names).concat(newSaid(old, d, true));
      if (rule === "add") { try { unread = unread.concat(addSaid(old, d).unread); d = IN.page.add(old, d); } catch (e) { return { error: "It could not be joined to the data showing." }; } }
      pgFormulasNew(d, got, rule === "add" ? old : null, al.data.rows.length); pgShape(old, d);      // the file's formulas come alive with it, by a folder as by hand (step MS1b)
      d.title = old.title; pgAsks(d, got.notes, true);      // the line it was read by, for the next file (step HF3)
      return { d: d, span: WT.span(got.data), turned: PORTAL.sources.tongueSaid(old, d), unread: unread, left: outSaid(IN.page.left(all, got)) };
    }, function (e) {
      if (e && (e.name === "NotReadableError" || e.name === "NotFoundError")) return { online: true };
      var m = e && e.unreadable ? e.message : tooBig(e); return { error: m && m !== "[object Object]" && !/^Error/.test(m) ? m : "The file could not be read." };
    });
  }
  function wtCheck(id, byHand) {
    var w = wtGet(id); if (!w || !w.on || !wtCan(id)) return Promise.resolve();
    if (w.via) return DR ? drCheck(id, w, byHand) : Promise.resolve();                // a file chosen in a drive (U13): looked at in the drive
    return wtHandle(id).then(function (h) {
      if (!h) { if (byHand) wtSay(id, { title: "The folder is not linked in this browser", line: "Choose it again with Folder.", acts: ["close"] }, "bad"); return; }
      return wtAllowed(h, byHand).then(function (ok) {
        if (!ok) { wtAllow[id] = 1; wtWaitPaint(); wtShow(id); return; }      // told at the corner, on opening too (step CL7: the bell that counted it is out of the code)
        if (wtAllow[id]) { delete wtAllow[id]; wtWaitPaint(); }
        return PORTAL.bringin.list(h).then(function (list) { return wtFrom(id, w, list, byHand); });
      });
    }).then(null, function () { if (byHand) wtSay(id, { title: "The folder could not be read", line: "Nothing changed. Choose it again with Folder.", acts: ["close"] }, "bad"); });
  }
  // what the rules pick of a list (a folder's entries, or a drive's file as U13 hands it: `get` reads its bytes), told, used or refused
  function wtFrom(id, w, list, byHand) {
          var r = WT.pick(list, w.last, w.skip);
          if (!r.file) { if (byHand) wtSay(id, WT.nothing(r, Date.now()), r.why === "online" || r.why === "shortcut" || r.why === "kind" ? "bad" : "ok"); return Promise.resolve(); }
          var ent = list.filter(function (e) { return (e.f || e.get) && WT.key(e) === r.key; })[0];
          return (ent.f ? Promise.resolve(ent.f) : ent.get()).then(function (f) { return wtMeet(id, { r: r, f: f }, byHand); });
  }
  // the file picked, read and told, used or refused; without `p`, the one that waits read again (step HF3: a line was pressed, `p.heads`, or the source's own question was answered)
  function wtMeet(id, p, byHand) {
          var w = wtGet(id), r; p = p || wtWait[id]; if (!w || !p) return Promise.resolve(); r = p.r;
          return wtRead(id, p.f, p.heads).then(function (got) {
            if (got.online) { if (byHand) wtSay(id, WT.nothing({ why: "online", name: r.file.name, said: r.said }), "bad"); return; }
            var t = WT.tell(w, r.file, got, wtEdits(id)); t.said = WT.said(r.said); if (got.turned) t.said.push(got.turned); (got.left || []).concat(got.unread || []).forEach(function (x) { t.said.push(x); });      // the cells of the rows added that cannot be counted, named before they are added (step DW1)
            wrote(t.log, wtTrail(id));
            if (t.act === "refuse") { w.skip.push(r.key); wtPut(id, w); delete wtWait[id]; wtWaitPaint(); wtSay(id, t); return; }
            if (t.act === "use") return wtUse(id, r, got, true).then(function () { wtSay(id, t); });
            wtWait[id] = { r: r, got: got, t: t, f: p.f, heads: p.heads }; wtWaitPaint(); wtSay(id, t);
          });
  }
  // a newer file waits, two lines of which may hold the names (step HF3): what the source's page says of it, as `pgLines` does of the source's own rows, and the line pressed there or on the notice
  function wtLines(id) { var p = wtWait[id], a = p && p.got.asks; return a ? Object.assign(pgSaid(a.q), { waits: p.r.file.name + (a.sheet && (tbEntry(id) || {}).tabs ? " · " + a.sheet : "") }) : null; }
  function wtLine(id, at) { var p = wtWait[id], a = p && p.got.asks; if (!a) return Promise.resolve(); p.heads = Object.assign({}, p.heads); p.heads[a.sheet] = at; return wtMeet(id); }
  // a source edited by hand (step DA4c1): a newer file is never used before the reader chose Replace or Keep mine. `wtEdits`: how many
  // changes; `wtAsks`: a file that waits is told again as the question where the source was
  // edited since it was found (true: asked, nothing used)
  function wtEdits(id) { return tbIds(id).reduce(function (n, t) { return n + pgEdited(t); }, 0); }
  function wtAsks(id) { var p = wtWait[id], n = wtEdits(id); if (p && p.got.asks) { wtSay(id, p.t); return true; } if (!p || !n) return false; if (p.t.act !== "ask") { var said = p.t.said; p.t = WT.tell(wtGet(id), p.r.file, p.got, n); p.t.said = said; } wtSay(id, p.t); return true; }
  function wtUse(id, r, got, auto) {
    return Promise.resolve(tbThen(id, function () { return wtUseOwn(id, r, got, auto); })).then(null, function (e) { pgFail(e); });      // what was there is kept whole for Undo (step DA3p2b)
  }
  function wtUseOwn(id, r, got, auto) {
    var old = pagesData[id], w = wtGet(id), was = got.tabs ? { list: pgList(), tabs: got.tabs.map(function (t) { return { id: t.id, d: pagesData[t.id] }; }) } : null;
    // every tab kept or none (step MS1a); its Undo gives each tab back as it was, and the list with it
    return (got.tabs ? tbKeepAll(id, got.tabs, []).then(function () { tbAfter(id, got.M, got.met, new Date().toISOString()); }) : pgSave(id, got.d, null, true)).then(function () {
      wtUndo[id] = { data: old, was: was, last: w.last, key: r.key, file: r.file };
      w.last = { key: r.key, name: r.file.name, when: r.file.when, at: Date.now() }; wtPut(id, w);
      delete wtWait[id]; if (!auto) wrote(WT.used(r.file, got, WT.how(w, true), false), wtTrail(id));
      wtAgain(id); wtRepaint();
    }, function (e) { pgFail(e); });
  }
  function wtUndoIt(id) {
    var u = wtUndo[id], w = wtGet(id); if (!u || !w) return;
    (u.was ? pgOne(u.was.tabs.length, function () { return u.was.tabs.reduce(function (q, t) { return q.then(function () { return pgSave(t.id, t.d, null); }); }, Promise.resolve()); }).then(function () { tbPut(u.was.list.filter(function (p) { return !!tbEntry(p.id); })); }) : pgSave(id, u.data, null)).then(function () {
      w.last = u.last; w.skip.push(u.key); wtPut(id, w); delete wtUndo[id];
      wrote(WT.undone(u.file), wtTrail(id)); wtAgain(id); wtRepaint();
      wtSay(id, { title: "Undone: " + u.file.name, line: "The data is back as it was. This file is not picked up again; Upload still takes it by hand.", acts: ["close"] }, "ok");
    }, function (e) { pgFail(e); });
  }
  // (the one rule of what follows a save, step DA3p2c: forgotten for the source and all that draws from it; `wtRepaint` draws what shows)
  function wtAgain(id) { try { tbFresh(id);
    if (!/^#?(home$|page-|data-|$)/.test(location.hash)) pgDrawn(); } catch (e) {} }      // a slide that shows draws the new figures at once (step MN1), one presented or edited too (step R-Behind)
  // a source of one tab that gets its owner (step MS1a: a second tab) takes its folder or its drive's file to the owner, where a source's are kept
  function wtMove(from, to) {
    var w = wtGet(from); if (!w) return; wtPut(to, w); wtPut(from, null);
    wtHandle(from).then(function (h) { if (h) return wtKeep(to, h).then(function () { return wtKeep(from, null); }); });
    [wtWait, wtAllow, wtUndo].forEach(function (o) { delete o[from]; }); wtGone(from);
  }
  // what is told: a floating notice a source (its name, the source, what it holds, its buttons); one left for later waits in the source's menu and is told again at the next look
  function wtGone(id) { PORTAL.said.cornerOff(id); }
  function wtSay(id, t, k) {
    wtGone(id);
    k = k || (t.act === "refuse" ? "bad" : (t.act === "wait" || t.act === "ask" || t.act === "names") ? "new" : "ok");
    var B = { use: ["Use it", "pz-go", function () { wtUseNow(id); }],
      later: ["Not now", "", function () { var p = wtWait[id]; wtGone(id); if (p) wrote("Left for later: " + p.r.file.name + ". It waits in the data source's menu.", wtTrail(id)); }],
      // the question on a source edited by hand (step DA4c1): Replace uses the file (its Undo gives the edited data back), Keep mine
      // sets it aside by the watch's own skip, so it is not offered again
      replace: [PORTAL.sources.replaceSaid(wtEdits(id)), "", function () { var p = wtWait[id]; if (p) wtUse(id, p.r, p.got, false).then(function () { wtSay(id, { title: "Used: " + p.r.file.name, line: p.t.line.replace(/ · this data source was edited by hand$/, ""), said: p.got.left, acts: ["undo", "close"] }, "ok"); }); }],
      mine: [PORTAL.sources.KEEP_MINE, "pz-go", function () { var p = wtWait[id], w = wtGet(id); wtGone(id); if (!p || !w) return; w.skip.push(p.r.key); wtPut(id, w); delete wtWait[id]; wtWaitPaint(); wrote("Kept as edited by hand: " + p.r.file.name + " was set aside.", wtTrail(id)); }],
      useauto: ["Use it, and switch on autopilot", "", function () { if (wtAsks(id)) return; var w = wtGet(id); if (w) { w.auto = true; wtPut(id, w); wrote("Autopilot on for " + wtTitle(id), wtTrail(id)); } var p = wtWait[id]; if (p) wtUse(id, p.r, p.got, false).then(function () { wtSay(id, { title: "Used, and autopilot is on: " + p.r.file.name, line: "A newer file in " + (w ? w.folder : "the folder") + " is used at once from now on, and told.", said: p.got.left, acts: ["undo", "close"] }, "ok"); }); }],
      undo: ["Undo", "", function () { wtUndoIt(id); }], close: ["Close", "", function () { wtGone(id); }],
      allow: ["Allow the folder", "pz-go", function () { wtGone(id); wtCheck(id, true); }], sign: ["Sign in", "pz-go", function () { wtGone(id); wtCheck(id, true); }], open: ["Open it", "", function () { wtGone(id); wtOpen(id); }] };
    var acts = (t.acts || ["close"]).slice(); if (!wtHere(id) && acts.indexOf("open") < 0) acts.splice(acts.length - 1, 0, "open");
    // a line a button, and what each gives over them, as on the source's page (step HF3)
    var N = acts.indexOf("names") < 0 ? null : wtLines(id); acts = N ? N.lines.map(function (x) { B["line-" + x.at] = [(x.row ? "Row " : "Line ") + x.line, "", function () { wtLine(id, x.at); }]; return "line-" + x.at; }).concat(acts) : acts;
    PORTAL.said.corner({ src: id, kind: k, title: t.title, of: wtTitle(id), line: t.line, more: N ? N.lines.map(function (x) { return x.said + "."; }).concat(t.said || []) : t.said,
      acts: acts.filter(function (a) { return B[a]; }).map(function (a) { var b = tb(B[a][0], B[a][1], B[a][2]); b.id = "wt-" + a; return b; }) });
  }
  function wtShow(id) {
    if (wtAllow[id] && DR && (wtGet(id) || {}).via) { var v = wtGet(id); wtSay(id, DR.again(drOf(v.via.d), v.via.n), "new"); return; }
    if (wtAllow[id]) { var w = wtGet(id); wtSay(id, { title: "Allow the folder again: " + (w ? w.folder : ""), line: "The browser asks once a visit before Madav reads it.", acts: ["allow", "close"] }, "new"); return; }
    if (wtWait[id]) wtSay(id, wtWait[id].t);
  }
  // one menu for a watched source, on its tile and its page in the Data Factory and on a page that uses it: what it watches, Check now, Autopilot, Stop watching, and
  // Replace or Add (step DA3b2)
  function wtMenu(id, anchor) {
    var w = wtNow(id); if (!w) return;
    var sw = el("input", { type: "checkbox", id: "wt-autopilot", "aria-label": "Autopilot" }); sw.checked = !!w.auto;
    sw.addEventListener("change", function () { wtAuto(id, sw.checked); });
    // Replace or Add (step DA3b2): the source's one setting (`wtRule`), two rows of this menu, the chosen one ticked; it acts at once and
    // the menu stays (the rail of the window Your data sources, which showed the same value, is deleted: step DA3b3)
    var rules = [["replace", "Replace the data", ["M3 12a9 9 0 0 1 15-6.7L21 8", "M21 3v5h-5", "M21 12a9 9 0 0 1-15 6.7L3 16", "M3 21v-5h5"]], ["add", "Add to the data", ["M12 5v14", "M5 12h14"]]].map(function (o) {
      return PORTAL.menu.row({ id: "wt-" + o[0], role: "menuitemradio", at: { "data-v": o[0] }, ic: o[2], t: o[1], stay: true, fn: function () { wtRule(id, o[0]); mark(); } });
    });
    function mark() { var now = wtRule(id); rules.forEach(function (b) { var on = b.getAttribute("data-v") === now; b.classList.toggle("mn-on", on); b.setAttribute("aria-checked", on ? "true" : "false"); }); }
    mark();
    PORTAL.menu.open({ by: anchor, at: function () { return barAnchor(anchor); }, side: "end", cls: "menu wt-menu", label: "Watched folder", rows: [{ head: WT.line(w) }].concat(w.wait ? [{ id: "wt-wait", at: { "data-wait": w.wait }, ic: w.wait === "file" ? ["M12 20V9", "M7 13l5-5 5 5", "M5 4h14"] : ["M12 3l8 3v6c0 4.6-3.2 7.9-8 9-4.8-1.1-8-4.4-8-9V6z", "M9 12l2 2 4-4"], t: WT.WAIT_ACTS[w.wait], fn: function () { if (w.wait === "file") wtUseNow(id); else { wtGone(id); wtCheck(id, true); } } }] : [], [
      { id: "wt-check", title: "Look in the folder now", ic: ["M3 12a9 9 0 1 0 3-6.7", "M3 4v5h5"], t: "Check now", fn: function () { wtCheck(id, true); } },
      el("label", { class: "mn-r", title: "On: a newer file is used at once and told, with Undo. Off: you are told and confirm it." }, [icon(["M12 3v4", "M12 17v4", "M3 12h4", "M17 12h4", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"]), el("span", { text: "Autopilot" }), sw]), null,
      { id: "wt-stop", bad: true, title: "The folder is no longer looked in; the data stays", ic: ["M6 6l12 12", "M18 6L6 18"], t: "Stop watching", fn: function () { wtStop(id); } }, null,
      { head: w.via ? "When it is saved again" : "When a newer file arrives", cls: "wt-rule" }], rules) });
  }
  // when the app opens, every watched source looks in its folder once
  if (WT && !document.documentElement.hasAttribute("data-file")) pagesIn.then(function () {
    setTimeout(function () { Object.keys(wtAll()).forEach(function (id) { if (tbHas(id)) wtCheck(id, false); }); }, 1200);
  });
  // a place names a source by any of its ids (a dashboard drawn from it, a tab of it): its watch is kept under the source's own (`wtOf`; step MS1a)
  function wtOf(id) { return tbSrc(pgBase(id)); }
  PORTAL.shell.watch = WT ? { can: function (id) { return wtCan(wtOf(id)); }, start: wtStart, check: function (id, h) { return wtCheck(wtOf(id), h); }, stop: function (id) { wtStop(wtOf(id)); }, auto: function (id, on) { wtAuto(wtOf(id), on); }, menu: function (id, a) { wtMenu(wtOf(id), a); }, show: function (id) { wtShow(wtOf(id)); },
    of: function (id) { return wtNow(wtOf(id)); }, way: function () { return wtWay(); }, line: function (id) { return WT.line(wtNow(wtOf(id))); },
    ways: wtWays, rule: function (id, v) { return wtRule(wtOf(id), v); }, title: function (id) { return wtTitle(wtOf(id)); } } : null;
