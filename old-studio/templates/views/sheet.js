// A page made from a reader's own file (the owner chose "any spreadsheet as a new page"). One view draws every such page: which
// one is in the address ("#page-<id>"). The page is a description handed to the engine (PORTAL.kpiHost.page): its columns of
// names are what it is filtered and grouped by, its columns of figures are what is added up, a row counts as one. Nothing
// is written here for a single file, and nothing is decided: the same file always gives the same page.
PORTAL.view("sheet", function (root, ctx) {
  var H = PORTAL.kpiHost, made = {}, asked = {}, came = {}, turn = 0, box = document.createElement("div"); box.className = "wrap sheet";
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function idNow() { var m = /^#page-([a-z0-9]{4,12})$/.exec(location.hash || ""); return m ? m[1] : ""; }
  function low(t) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
  // What a link to another page gives: each of that page's figures as a measure here, counted once per value of the linked column
  // (the link in words is PORTAL.sources.links, said on the data source's page since step DA3c1)
  function linked(d, P, measures) {
    var C = {}; d.cols.forEach(function (n, i) { C[n] = i; });
    (d.links || []).forEach(function (l) {
      var o = PORTAL.sources.renamed(P.data(l.to)); if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims[l.b]) return;
      var bi = o.cols.indexOf(l.b), pl = function (v) { return Array.isArray(v) ? v[0] : v; }, wi = o.cols.indexOf("~n"), theirs = o.dims[l.b].map(low), fa = (d.face || {})[l.a], fb = (o.face || {})[l.b], ai = C[l.a], tot = {};
      // a value's own rows there: by its words, and where one of the two columns is named as a workbook's sheet shows, by its figure (a new source's 25% and an older one's 0.25: PORTAL.names.meet, step KN1)
      var names = d.dims[l.a].map(function (n) { var w = [low(n)]; if (fa === 1 || fb === 1) PORTAL.names.meet(o.dims[l.b], n, fb, fa).forEach(function (i) { if (w.indexOf(theirs[i]) < 0) w.push(theirs[i]); }); return w; });
      o.sums.concat(["rows"]).forEach(function (mk) {
        var mi = o.cols.indexOf(mk), w = tot[mk] = {}, mean = mk !== "rows" && (o.avg || []).indexOf(mk) >= 0, x = mean ? H.hundred(o, mk) : 1;
        // (step R-Total-3, F325) one its own source averages, a Kind chosen there or the reader's rule, is averaged here too: of each value of the linked column its sum and how many figures it holds
        if (mean) o.rows.forEach(function (r) { var id = low(o.dims[l.b][r[bi]]), v = r[mi]; w[id] = PORTAL.figures.mean(w[id], Array.isArray(v) ? [v[0] * x, v[1]] : PORTAL.figures.value(v) === null ? null : v * x); });
        else o.rows.forEach(function (r) { var id = low(o.dims[l.b][r[bi]]); w[id] = (w[id] || 0) + (mk === "rows" ? wi < 0 ? 1 : r[wi] : pl(r[mi])); });
        var label = (mk === "rows" ? "Rows" : o.labels[mk]) + " (" + o.title + ")";
        // `seen`, `whole`, `of`: how many rows of the joined source stand behind an ID, how many it holds, its name: the engine says with them how much of it a figure covers (point F349)
        measures["j" + l.id + "_" + mk] = { label: label, ids: function (r) { return names[r[ai]] || [undefined]; }, worth: function (id) { return w[id] || (mean ? null : 0); }, avg: mean || undefined, pct: (mean && H.percent(o, mk)) || undefined, one: PORTAL.exact.word(label), many: PORTAL.exact.word(label), span: "all of " + o.title, note: "Joined on " + d.labels[l.a],
          seen: function (id) { return Object.prototype.hasOwnProperty.call(tot.rows, id) ? tot.rows[id] : 0; }, whole: function () { var n = 0; Object.keys(tot.rows).forEach(function (id) { n += tot.rows[id]; }); return n; }, of: o.title };
      });
    });
  }
  // The name a page's answers are kept under between visits: what its lines were made of, as a short text (step SP3, observation 476,
  // cause 6: nothing of a dashboard made from a file was kept, because its lines had no name). The rule, agreed with the data build:
  // the mark the store gave the writing of its source's rows (`rows.v` in its head, PORTAL.ingest.mark once they are read: given anew
  // each time the rows are written, so a newer file, a row changed in the Data Factory or figures typed again is another mark),
  // TOGETHER WITH a print of everything of the head the lines are made from, since a save that changes no row writes the head alone
  // and keeps the mark: its columns in order, which are added up and which averaged, its month, the kinds chosen for its columns,
  // the reader's own columns (`calc`), its renames, its joins with the mark of each joined source's rows, and each grouping's names (a
  // grouping long enough to be kept in parts with the rows stands under their mark). The same text for the same lines, in any
  // visit; a column added, a join made, a kind changed, a row edited, a newer file: another. It stands in the head before a row is
  // read. A new thing the lines read beside the rows goes into this print in the same step.
  // -> { id: the record its answers are kept under (its source's), made } or null where the rows have no mark (nothing is kept then)
  function markOf(b) { var IN = PORTAL.ingest, r = b && b.rows, m = Array.isArray(r) ? (IN && IN.mark ? IN.mark(r) : "") : r && typeof r.v === "string" ? r.v : ""; return /^[a-z0-9]{6,30}$/.test(m) ? m : ""; }
  function linesOf(id, base, d, P) {
    var L = PORTAL.ledger, S = PORTAL.sources, mark = markOf(base); if (!mark || !L || !L.print || !d || !Array.isArray(d.cols)) return null;
    var most = (S && S.PART) || 100000, dims = d.dims && typeof d.dims === "object" ? d.dims : {};
    var names = Object.keys(dims).sort().map(function (k) { var v = dims[k]; return k + ":" + (Array.isArray(v) && v.length <= most ? L.once(v, "\u0001names", function () { return L.print([v]); }) : ""); });
    var joins = (Array.isArray(base.links) ? base.links : []).map(function (l) { return [l, l && P && P.data ? markOf(P.data(l.to)) : ""]; });
    return { id: "page-" + (base.of && base.of.id ? base.of.id : id), made: mark + "." + L.print(JSON.stringify([d.cols, d.sums || [], d.avg || [], d.month || "", base.kinds || null, base.calc || [], base.names || null, joins, names].concat(base.look && base.look.mine ? [base.look.mine] : [], d.over ? [d.over] : []))) };      // (`over`: which of its columns are a division, step R-Total-3)
  }
  // its kept answers read ahead, while its rows are still being read (the name stands in the head)
  function ahead(id, P) { var K = PORTAL.keptAnswers, b = id && P ? P.data(id) : null, n = null; try { n = b && K && K.lines ? linesOf(id, b, PORTAL.sources.derive(b), P) : null; } catch (e) { n = null; } if (n) K.lines(n.id, n.made); return n ? n.id : ""; }
  // then `fn`, in a task of its own, once those kept answers are in (at most a quarter of a second: they were asked for before the rows)
  function after(rec, fn) { var K = PORTAL.keptAnswers, t0 = Date.now(); (function wait() { setTimeout(function () { var s = rec && K && K.state ? K.state(rec) : null; if (!s || s.ready || Date.now() - t0 > 250) fn(); else wait(); }, 0); })(); }
  // the page as the engine is handed it, its figures and how it was built: the same for the page that shows and for one made ready for a
  // figure of it shown elsewhere (step SP2). `none`: it has no column of its own
  function desc(id, P, base) {
    var none = !(base.cols && base.cols.length), d = PORTAL.sources.derive(base);      // the reader's own columns worked out by the one rule (step DA3c1)
    // what it is grouped by and what is added up: the engine's one rule for a data set read from a file (kpihost.js, described)
    var DS = H.described(d), C = DS.C, DIMS = DS.DIMS, measures = DS.measures;
    linked(d, P, measures);
    var o = { root: root, ctx: ctx, view: "sheet", key: "page-" + id, title: d.title, money: d.source, data: { dims: d.dims, cols: d.cols, rows: d.rows }, DIMS: DIMS, shown: Array.isArray(d.filters) ? d.filters : null, measures: measures, words: ["row", "rows"], table: d };
    // the names its columns had (step R-Behind): what a title the app made of them is told by; a joined source's too, by the keys its figures have here
    var SC = PORTAL.sources, was = function (b, key, say) { return SC.calledBy(b).map(function (at) { var th = b === base ? H.things(Object.assign({}, d, { labels: Object.assign({}, d.labels, at) })) : null, x = {}; Object.keys(at).forEach(function (k) { x[key(k)] = say(at[k]); }); if (th) x.rows = th.label; return x; }); };
    if (Array.isArray(base.called)) o.called = was(base, String, String);
    (d.links || []).forEach(function (l) { var b = l && P && P.data ? P.data(l.to) : null; if (b && Array.isArray(b.called)) o.called = (o.called || []).concat(was(b, function (k) { return "j" + l.id + "_" + k; }, function (t) { return t + " (" + b.title + ")"; })); });
    if (d.month) { o.month = function (r) { return r[C.month]; }; o.monthName = (d.labels || {}).month || ""; }      // monthName: the date column's own heading (a pivot's field is called by it)
    // where a date's day stands in its row (`said`, step IN2: after the columns; charts and filters go by its month): what a pivot groups by week and by day (F74)
    (d.said || []).forEach(function (k) { var i = PORTAL.sources.dayAt(d, k); if (i >= 0) (o.days = o.days || {})[k] = i; });
    if (d.cols.indexOf("~n") >= 0) o.summed = true;      // its rows are sums, each of so many (a downloaded file of slides: PORTAL.filecut)
    if (d.tpl && d.tpl.by === "keys") { if (PORTAL.assist) o.tpl = PORTAL.assist.keyed(d.tpl); }      // laid out as an assistant described it (piece 9), on these columns
    else if (d.tpl && PORTAL.gallery) o.tpl = PORTAL.gallery.clean(d.tpl, d.tpl.from);      // laid out as a template says (piece 8), filled with these figures
    if (Array.isArray(d.charts) && d.charts.length) o.charts = d.charts;      // the charts picked in Bring your figures (plan step U10)
    if (none) o.none = true; else o.lines = linesOf(id, base, d, P);
    if (P && P.stamp) o.stamp = function (board) { return PORTAL.stamp.rows(P.stamp({ page: "page-" + id, board: board }), new Date()); };      // when its figures were last brought in (step GF1)
    if (!DIMS.length) o.first = { form: "columns", m: Object.keys(measures)[0], dims: ["month"], size: "w6" };
    return o;
  }
  // the dashboard's lines as a spreadsheet file (step FX13), a kind of the one Download window: the rows its count of lines counts now
  // (its filters and controllers), every column of its data source under the names it shows (PORTAL.sources.sheet, the rule a data
  // source's own download is made by), written by the one writer (PORTAL.sheet) in slices, the screen given its turn between them
  // and, a sheet each, the figures its tiles show (`tiles`: step HD1, point B78)
  function linesFile(title, T, recs, tiles) {
    var at = new Map(), SLICE = 25000, head = null, rows = [], from = 0; T.rows.forEach(function (r, i) { at.set(r, i); });
    var list = recs.map(function (r) { return at.get(r); });
    return new Promise(function (done, fail) {
      (function next() {
        try {
          var part = PORTAL.sources.sheet(null, { table: T, rows: list, from: from, to: from + SLICE }); head = part.head; part.rows.forEach(function (r) { rows.push(r); });
          from += SLICE; if (from < list.length) { setTimeout(next, 0); return; }
          var name = String(title).replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "lines", n = function (x) { return x.toLocaleString("en-US"); };
          Promise.resolve(PORTAL.sheet(ctx, name + (tiles && tiles.length ? "" : " lines"), title, head, rows, null, { more: tiles })).then(function () { PORTAL.shell.say(title + " downloaded: " + n(list.length) + (list.length === T.rows.length ? list.length === 1 ? " row" : " rows" : " of " + n(T.rows.length) + " rows")); done(); }, fail);
        } catch (e) { fail(e); }
      })();
    });
  }
  // while the dashboard is edited its editing screen draws it (`draws`, editor/dash.js; step R-Behind, F535): once no hand holds anything of it, the screen then holding the engine it was drawn by
  function draw() { var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; if (!ed || !ed.draws || !ed.draws(drawn)) drawn(); }
  function drawn() {
    var id = idNow(), P = PORTAL.shell.pages, d = id && P ? P.data(id) : null, key = "page-" + id;
    // its source's rows not read yet in this visit (step DA3p2b): one calm line in the place of its tiles; the router draws the page
    // again once they are in (a page made ready for a chart elsewhere waits in `sheetWake`)
    var st = id && P && P.state ? P.state(id) : "", now = ++turn;
    // its rows are in since its last drawing (step SP3, observation 476: "No freeze over 0.2 s"): its lines are taken in first, in a
    // task of their own, as for a page made ready for a figure shown elsewhere (`ready`), the line "Reading its rows…" still
    // standing; the page is drawn in the next task. One task did both, the longest of a large dashboard's opening
    if (!st && came[id] && !made[key]) { var rec = came[id]; delete came[id]; ready(id); if (made[key]) { after(rec === 1 ? "" : rec, function () { if (turn === now && idNow() === id) draw(); }); return; } }
    box.textContent = "";
    if (st) { if (st === "reading") came[id] = ahead(id, P) || 1; box.appendChild(el("p", "empty sh-reading", st === "lost" ? "The rows of this data source could not be read in this browser." : "Reading its rows\u2026")); return; }
    // no "Your documents" over the title (plan step DT1, observation 233: the bar's Back and the trail do it); the page's actions stand at
    // the right end of the title's row (`o.acts`, the head's)
    var top = el("div", "xp-top");
    if (!d || !H || !H.page) { box.appendChild(el("div", "empty", "This page is not in this browser. Pages made from a file are kept in the browser they were made in.")); return; }
    // an empty dashboard (step OL-SD, decision 2700): a page with no column has nothing of its own to count, so it has no tool that
    // acts on a file's columns, no "Built at once" note and no line of rows; its tiles take their figures from elsewhere (`desc`)
    // the page's tools as the house's icon buttons (step PT1, observation 304: "Change all of them to small tiles with icons. When you
    // hover the mouse over it, show the text"): each its icon centred, its name on hover and as its accessible name, in today's order; no
    // file line ("Your file: …", deleted from the code: where the data comes from is said in the Data Factory)
    var acts = el("span", "sm-acts");
    function name(b, text) { b.title = text; b.setAttribute("aria-label", text); b.lastChild.textContent = text; }
    function tool(idn, text, tip, path, fn) {
      var b = el("button", "btn sh-tool ico"); b.type = "button"; b.id = idn;
      b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
      b.appendChild(el("span", "", text)); name(b, text); b.addEventListener("click", fn);
      return b;
    }
    // Remove this page goes the way the home's three dots go: to Recently deleted, said with its Undo, so nothing is asked twice (step VS1b)
    var rm = tool("sheet-remove", "Remove this page", "", "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13", function () { P.out(id); });
    rm.classList.add("bad");
    if (P.can()) {
      // Edit the figures stands on the data source's page (step DA3c3: "Data Factory only"), reached by "Open in Data Factory"; a chart's
      // own entry of its three dots stays the chart's
      // Upload, Folder and Drive of the page's file stand on its data source's page (step DA3c2: "Data Factory only"), reached by "Open
      // in Data Factory"
      // Add a column, Link with another file and Column kinds stand on the data source's page (step DA3c1: "Data Factory only"), reached by
      // "Open in Data Factory". A dashboard only reads (step DA3g): one drawn from another source has none of them either, its columns
      // and links are its source's, on that source's page, where its "Open in Data Factory" leads
      // the tool Data sources, which opened the same page as "Open in Data Factory", is deleted from the code (step DA3c4b)
    }
    // the same dashboard under a new name (step CD1, the point F197), as the home's three dots make it
    if (P.can() && P.twin) acts.appendChild(tool("sheet-copy", "Copy this dashboard", "", "M9 9h11v11H9zM5 15H4V4h11v1", function () { P.twin(id); }));
    acts.appendChild(rm); top.appendChild(acts);
    var o = desc(id, P, d); o.acts = top; o.head = function () { return el("h2", "xp-title pg-t", o.title); };
    var made1 = H.page(o); box.appendChild(made1);
    // what the page was built from at once, in words (piece 4, "Build it, then adjust"), until the reader puts it away
    var why = H.why ? H.why(key) : null, seen = {}; try { seen = JSON.parse(localStorage.getItem("portal.built") || "{}") || {}; } catch (e) {}
    var stayed = PORTAL.kpiLiveOf ? (PORTAL.kpiLiveOf().stayed || {})[key] : 0;      // it stays as it was built before a newer file lost a column (step HF9, point F408): what would be built now is not what stands here
    if (why && why.length && !seen[id] && P.can() && !stayed) {      // presented, the style puts it away (step FX22)
      var bl = el("div", "sh-built app-only"), ok = el("button", "btn", "Got it"), ic = el("span", "sh-bic"); bl.id = "sheet-built"; ok.type = "button"; ok.id = "sheet-built-ok";
      ic.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
      var tx = el("div", "sh-btx"); tx.appendChild(el("b", "", "Built at once from your figures, by fixed rules. Change anything: every tile has its own tools, and Standard in Saved views brings this back."));
      var ul = el("ul"); why.forEach(function (w) { ul.appendChild(el("li", "", w)); }); tx.appendChild(ul);
      ok.addEventListener("click", function () { seen[id] = 1; try { localStorage.setItem("portal.built", JSON.stringify(seen)); } catch (e) {} bl.remove(); });
      bl.appendChild(ic); bl.appendChild(tx); bl.appendChild(ok);
      var line = made1.querySelector(".xp-line"); if (line && line.parentNode) line.parentNode.insertBefore(bl, line.nextSibling); else box.insertBefore(bl, made1);
    }
    // the way to its own data source's page (plan step U17); where the tiles shown here from other dashboards take their figures is said in
    // About this data (step FX21)
    var here = P.here ? PORTAL.shell.pages.here({ page: key, board: made1.board }) : null; if (here) acts.insertBefore(here, acts.firstChild);
    if (H.api && H.api[key] && !o.none) H.api[key].lines = function () { return linesFile(o.title, o.table, H.api[key].records(), H.api[key].hand ? H.api[key].hand().figures(o.title) : null); };
    if (H.api && H.api[key] && PORTAL.shell.editor) PORTAL.shell.editor("sheet", H.api[key]);      // the pencil and the plus act on the page that shows
    made[key] = 1;
  }
  // a page made ready without being shown, for a figure of it shown on another page (step SP2, observation 476, causes 3 and 9): its rows
  // read, then its engine handed them with its arrangement, and no board drawn; it drew the whole board of that page unseen, then the
  // page that shows once more for each page made ready
  function ready(id) {
    var P = PORTAL.shell.pages, d = id && P ? P.data(id) : null, L = PORTAL.kpiLiveOf ? PORTAL.kpiLiveOf() : null, was; if (!d || !L || !H || !H.page || (P.state && P.state(id))) return;
    was = L.waking; L.waking = "page-" + id; try { H.page(desc(id, P, d)); } finally { L.waking = was; }
    made["page-" + id] = 1;
  }
  PORTAL.sheetWake = function (key) {
    var id = String(key).replace(/^page-/, ""), P = PORTAL.shell.pages, st = P && P.state ? P.state(id) : ""; if (made[key] || id === idNow()) return;
    if (!st) { ready(id); return; }
    if (st !== "reading" || asked[id]) return;
    asked[id] = 1; ahead(id, P); P.load(id).then(function () { delete asked[id]; PORTAL.sheetWake(key); PORTAL.farCame(key); });      // its rows first (step DA3p2b), then the tiles that show a figure of it, those alone
  };
  // its figures were changed in place: the page is made again from them, here and wherever a chart of it stands
  // (`later`, step DA3p2c: the page is only forgotten here; who asked draws the page that shows, and a page that does not show is made
  // again when it is opened or a chart of it is asked)
  PORTAL.sheetAgain = function (key, later) {
    var id = String(key).replace(/^page-/, ""), now = idNow(), P = PORTAL.shell.pages, d; delete made[key]; if (H && H.renew) H.renew(key); if (later) return;
    if (id === now) { draw(); return; }
    ready(id); d = now && P ? P.data(now) : null;
    if (d && (d.links || []).some(function (l) { return l && l.to === id; })) draw(); else PORTAL.farCame(key);      // the page that shows joins its rows: drawn whole; else its tiles that show them
  };
  (root.getElementById("app") || root).appendChild(box);      // inside the view's own frame, which a slide stretches to its height
  return { show: function () { draw(); } };      // the router shows the view at every change of address: the page's one draw (step SP2; a listener of its own drew it a second time)
});
