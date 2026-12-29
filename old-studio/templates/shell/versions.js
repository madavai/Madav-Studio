  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: VS_SAID, vsFinish, vsKeys, vsOpen, vsStale
  uses bar.js: say
  uses settings.js: IN
  uses documents.js: pagesData, pgData, pgDrawn, pgFaceOf, pgFail, pgFresh, pgNow, pgOne, pgSave, pgSlices, pgThen, tbEntry, tbNew, tbSrc, tbTabs,
    tbThen
  uses shared.js: wrote
  set by documents.js: VS_SAID. Why: VS_SAID is the message with an Undo that still stands for a source. documents.js puts three of its own here (the
    charts count another table, the kinds of its columns changed, a row that holds a total is counted no more) and empties it when that Undo is
    pressed; vsStale takes the message down at the source's next change. Whoever takes one of the two out decides who keeps the one message, and
    offers a call to say one.
  */
  // ---- earlier versions of a data source (step VS1; docs/briefs/VS1.md): what the one list (PORTAL.verslist, read after the shell) asks of the shell. A source of several tabs is one list, and a
  // moment is the whole source as it stood then, so it is never half of one file and half of another. `line` is a line of PORTAL.versions.lines: { at, of: { a tab's id: its version's id, "" the one in use } }
  function vsTabs(id) { var sid = tbSrc(id), l = tbTabs(sid); return l.length ? l : [{ id: sid, name: "" }]; }
  function vsList(id) {
    var tabs = vsTabs(id); return Promise.all(tabs.map(function (t) { return PORTAL.versions.list("page:" + t.id).then(function (x) { VS_NOW[t.id] = (x.now && x.now.at) || ""; var since = String((tbEntry(t.id) || {}).when || ""); if (x.now && !x.now.made && since) x.now.at = since; return { id: t.id, since: since, now: x.now || { at: "", made: null, rows: 0 }, was: x.was }; }); }))
      .then(function (l) { return PORTAL.versions.lines(l, new Date().toISOString()); });
  }
  // one tab as it stood at a moment, for the one sheet that draws it: its record as values, its table and the sheet it kept; null where it cannot be read
  function vsSee(id, line) {
    var v = line.of[id]; if (v === undefined) return Promise.resolve(null);
    return (v ? PORTAL.versions.load("page:" + id, v).then(function (r) { return r && r.data; }) : Promise.resolve(pgThen(id, function () { return pagesData[id]; }))).then(function (d) {
      var p = tbEntry(id); if (!d || !p) return null; if (d.source && d.source.file && p.file && !/^(Typed|Pasted) figures/.test(String(p.file))) p = Object.assign({}, p, { file: String(d.source.file) });
      return { data: d, rec: PORTAL.sources.record({ page: p, data: d, at: pgData, recs: null }), seen: pgFaceOf(id, d) };
    });
  }
  // what was changed in one tab since the version under it on the list (step VS1b, F290): a promise of PORTAL.versdiff's difference, or of the words why there is none. A version just shown is not read twice
  function vsDiff(id, line, under, see) {
    if (!under) return Promise.resolve("The first version kept: there is none before it to compare with."); if (under.of[id] === undefined) return Promise.resolve((under.miss || []).indexOf(id) >= 0 ? "Its state before is let go, so nothing can be compared." : "This tab came in with this version."); if (under.of[id] === line.of[id]) return Promise.resolve("Nothing was changed here since the version before.");
    return Promise.all([see(id, under), see(id, line)]).then(function (l) { return l[0] && l[1] ? PORTAL.versdiff.compare(l[0].data, l[1].data, pgSlices) : "Its state before is let go, so nothing can be compared."; });
  }
  // ---- what was pressed is kept, however soon the page is left (the point F340): a large source takes a moment to write, and a page reloaded or closed meanwhile lost it. So Bring back, and its Undo, are
  // noted first, in one small value written at once (`portal.bringing`): { of: { a tab's id: the version that is to stand }, from: { a tab's id: since when its state stood as it was pressed }, at: the moment
  // brought back, "" for its Undo }; it goes once all is kept. A page that opens and finds it finishes it before it reads any source (`vsFinish`): only where each tab still stands as it did then, or has it already
  var VS_KEY = "portal.bringing", VS_NOW = {};
  function vsWant(of, from, at) { try { localStorage.setItem(VS_KEY, JSON.stringify({ of: of, from: from, at: at })); } catch (e) {} }
  function vsKept() { try { localStorage.removeItem(VS_KEY); } catch (e) {} }
  function vsFinish() {
    var w = null; try { w = JSON.parse(localStorage.getItem(VS_KEY) || "null"); } catch (e) {} if (!w || !w.of || !w.from || !IN || !IN.head) return Promise.resolve();
    var ids = Object.keys(w.of).filter(function (t) { return /^[a-z0-9]{4,12}$/.test(t) && tbEntry(t); }), V, done = false, made = w.at ? { k: "back", of: String(w.at) } : { k: "undo" };
    return PORTAL.late.of("shell-versions").then(function () { V = PORTAL.versions; return Promise.all(ids.map(function (t) { return Promise.all([IN.head("page:" + t), V.load("page:" + t, String(w.of[t]))]); })); }).then(function (l) {
      if (!l.length || l.some(function (x, i) { var h = x[0], m = h && h.made; return !h || !x[1] || (((m && m.at) || h.when) !== w.from[ids[i]] && !(m && m.k === made.k && m.of === made.of && m.at > w.from[ids[i]])); })) return;      // saved since by another window: that stands
      if (ids.length > 1) made.set = tbNew(); return l.reduce(function (q, x, i) {
        var d = x[1].data, t = ids[i]; d.title = x[0].data.title; vsKeys(x[0].data, d); PORTAL.sources.calledNext(x[0].data, d); return q.then(function () { return IN.keep({ data: d, name: (d.source || {}).file || "", when: new Date().toISOString() }, "page:" + t, { was: null, made: made, since: String((tbEntry(t) || {}).when || "") }); });
      }, Promise.resolve()).then(function () { done = true; });
    }).then(null, function (e) { if (window.console) console.error(e); }).then(function () {
      vsKept(); if (!done || !w.at) return; var name = String((tbEntry(tbSrc(ids[0])) || {}).title || ""); wrote("An earlier version brought back: " + name, "page-" + ids[0]); setTimeout(function () { say("The version of " + PORTAL.unsaved.since({ when: w.at }) + " is back: " + name); }, 0);
    });
  }
  // the tabs with something typed and not saved, asked as a newer file asks it (`pgNewer`); looks alone fit whatever rows stand, and stay (F345)
  function vsLeft(sid) { return IN && IN.unsaved ? IN.unsaved.heads().then(function (l) { return vsTabs(sid).map(function (t) { return t.id; }).filter(function (t) { return l.some(function (x) { return !x.head.fresh && !/^look\./.test(String(x.head.base || "")) && (x.id === t || (x.live && x.id.indexOf(t + "~") === 0)); }); }); }) : Promise.resolve([]); }
  // brought back: every tab of that moment takes the place of the one in use, which joins the list; one step, with its Undo. Its name is the one it has now
  function vsBack(id, line) {
    var S = PORTAL.sources, sid = tbSrc(id), ids = Object.keys(line.of).filter(function (t) { return line.of[t] && tbEntry(t); }), name = String((tbEntry(sid) || {}).title || ""), was = {}, want = {}, from = {}; ids.forEach(function (t) { want[t] = line.of[t]; from[t] = VS_NOW[t]; }); vsWant(want, from, line.at);
    var all = function (get, what, say) { return pgOne(ids.length, function () { return ids.reduce(function (q, t) { return q.then(function () { return pgSave(t, get(t), what, false, say); }); }, Promise.resolve()); }); };
    var shows = function () { ids.forEach(function (t) { pgFresh(t, true); }); if (S.idOf(location.hash) && PORTAL.dataAgain) PORTAL.dataAgain(true); else pgDrawn(); };
    return pgNow(ids, true).then(function () { return tbThen(sid, function () {}); }).then(function () { return Promise.all(ids.map(function (t) { was[t] = pagesData[t]; return PORTAL.versions.load("page:" + t, line.of[t]); })); }).then(function (recs) {
      if (recs.some(function (r) { return !r; })) throw new Error("gone"); var got = {}; ids.forEach(function (t, i) { got[t] = recs[i].data; got[t].title = was[t].title; vsKeys(was[t], got[t]); });
      return all(function (t) { return got[t]; }, "An earlier version brought back", { back: line.at }).then(function () {
        vsKept(); return Promise.all(ids.map(function (t) { return PORTAL.versions.list("page:" + t); })).then(null, function () { return []; });
      }).then(function (l) {      // what its Undo would bring back is known before it is offered: the version each tab just left behind
        want = {}; from = {}; l.forEach(function (x, i) { var m = x.now && x.now.made, v = x.was[x.was.length - 1]; if (v && m && m.k === "back" && m.of === line.at) { want[ids[i]] = v.id; from[ids[i]] = x.now.at; } });
        shows(); VS_SAID = { ids: ids, n: PORTAL.said.say("The version of " + PORTAL.unsaved.since({ when: line.at }) + " is back: " + name, { undo: function () { VS_SAID = null; vsWant(want, from, ""); all(function (t) { vsKeys(got[t], was[t]); return was[t]; }, null).then(vsKept, function (e) { vsKept(); throw e; }).then(shows, pgFail); } }) }; return true;
      }, function (e) { vsKept(); return Promise.all(ids.map(function (t) { return pagesData[t] === got[t] ? pgSave(t, was[t], null) : null; })).then(null, function () {}).then(function () { shows(); throw e; }); });      // all of its tabs or none
    }).then(null, function (e) { vsKept(); throw e; });
  }
  // the ids given out since stay given (the hand check's F146): a column of one's own and a file's new column get one no other ever had, so no chart finds another column under its own
  function vsKeys(now, then) {
    var n = Math.max(+now.calcN || 0, +then.calcN || 0); if (n) then.calcN = n; var a = IN.page.given(now), b = IN.page.given(then), g = { d: Math.max(a.d, b.d), m: Math.max(a.m, b.m) }; if (g.d > b.d || g.m > b.m) then.given = g;
  }
  // the Undo of a Bring back is said until the next change of that source, or its removal (F149): after that it would take back another's work
  var VS_SAID = null;
  function vsStale(id) { var s = VS_SAID; if (!s || s.ids.indexOf(id) < 0) return; VS_SAID = null; PORTAL.said.hush(s.n); }
  function vsOpen(id) { PORTAL.late.ask("shell-versions", function () { var sid = tbSrc(id), had = [], see = function (t, l) { var k = t + "~" + l.of[t], x = had.filter(function (q) { return q.k === k; })[0]; if (!x) { had.push(x = { k: k, p: vsSee(t, l) }); if (had.length > 3) had.shift(); } return x.p; }; PORTAL.verslist.open({ name: String((tbEntry(sid) || {}).title || ""), tabs: vsTabs(sid), at: id, list: function () { return vsList(sid); }, see: see, left: function () { return vsLeft(sid); }, diff: function (t, l, under) { return vsDiff(t, l, under, see); }, back: function (l) { return vsBack(sid, l).then(null, function (e) { if (e && e.message === "gone") say("This version could not be read. Nothing was changed."); else pgFail(e); return false; }); } }); }); }
