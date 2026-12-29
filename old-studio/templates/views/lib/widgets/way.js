  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: wayBtn, wayNow, wayPrint, wayPut
  offers on PORTAL: nothing
  uses model.js: ctlLiveOf, ctlPage, ctlTiles, ctlView, h, LIVE, root, view, X
  uses kpi.js: copy, cur, ids, layout, star, state, tabNow, tabsOf, tidy, views
  uses heads.js: saidOut, showView
  uses on PORTAL ledger.js: ledger
  uses on PORTAL dctl.js: dctl
  */
  // ---- what a dashboard shows of its views, handed out and taken in as values (step FL3): a link to a view, and what was left as it was. `wayNow` says it, `wayPut`
  // lays it on the page without drawing it -> { miss: [[what, its name]] what this dashboard does not have, again: is it to be drawn anew }
  //   w: the saved view that shows ("" Standard; not said for the one the page keeps by itself, which is each browser's own), n: its name, t: the tab, c: the controllers (`cs`, handed out alone: each in words)
  /*app<*/
  function wayNow(own) {      // (`own`: for this browser itself, the view the page keeps by itself too)
    var v = cur >= 0 ? views[cur] : null, ts = tabsOf(), o = {}, ct = PORTAL.dctl ? PORTAL.dctl.view(ctlTiles(), ctlLiveOf(ctlTiles()), ctlPage()) : null;
    if (!v) o.w = ""; else if (v.st || own) { o.w = v.id; o.n = v.name; } if (ts.length) o.t = tabNow(ts) || ""; if (ct) { o.c = ct; o.cs = ctlTiles().filter(function (t) { return ct[t.id] !== undefined; }).map(function (t) { return wayWords(t, ct[t.id]); }); } return o;
  }
  // where a controller stands, for the card of a link: [its name and where it stands, does it hold a name of the data]
  function wayWords(t, v) {
    var nm = (t.ob.nm || "Controller") + ": ", d = t.dv && t.dv.d; if (typeof v === "number") return [nm + (v > 0 ? "+" : "") + v + "%", false];
    if (d === "member") return [nm + String(v).split("|").join(" to "), !(v === "All" && PORTAL.dctl.ALLK[t.ob.ck])];      // a member's name, also one made of digits alone
    return [nm + String(v).split("|").map(function (x) { return d === "month" && /^\d{4}-\d\d$/.test(x) ? X.monYear(x) : x; }).join(" to "), false];
  }
  // a print of the dashboard's own arrangement: its views, what stands in each, and the one it opens with, each tile as it is read back (its values in one order)
  function wayPrint() { return PORTAL.ledger.print(JSON.stringify([star, views.map(function (v) { return [v.id, tidy(copy(v.items), ids()), v.tabs || 0, v.st ? 1 : 0]; })])); }
  function wayPut(o) {      // (`p`: the print what was left was left with; where the arrangement is another since, made in another tab or brought in, it shows: no tab and no view over it)
    var miss = [], again = false, i = -1, ts, old = o.p !== undefined && o.p !== wayPrint(), was = cur;
    if (typeof o.w === "string") { if (o.w) views.forEach(function (v, x) { if (v.id === o.w) i = x; }); if (o.w && i < 0) miss.push(["view", o.n || ""]); else if (i !== cur && !old) { showView(i, true); again = true; } }
    ts = tabsOf(); if (typeof o.t === "string" && !(old && o.w && i >= 0 && i !== was)) { if (o.t && ts.indexOf(o.t) < 0) { miss.push(["tab", o.t]); delete LIVE.tab[view]; } else if (!old && ts.length && (tabNow(ts) || "") !== o.t) { LIVE.tab[view] = o.t; again = true; } }
    if (old && typeof o.t === "string") { var v9 = cur >= 0 && views[cur].st ? views[cur].tab || "" : ""; if ((tabNow(ts) || "") !== v9) again = true; if (v9) LIVE.tab[view] = v9; else delete LIVE.tab[view]; }      // the tab it opens with by itself
    if (o.c && ctlTiles().length) { ctlView({ ct: o.c, items: layout }); again = true; }
    return { miss: miss, again: again, old: old };
  }
  // the page's tool beside Play: a link to what shows (`PORTAL.linkcard`, asked for late); where the page has no address it stands greyed and says why
  function wayBtn() {
    var why = !PORTAL.viewlink.here(), t = why ? "This page has no address here: open the app at its web address to copy a link." : "Copy a link to this view";
    var b = h("button", { type: "button", cls: "btn sh-tool ico wg-lnico", id: "wg-link", title: t, "aria-label": "Copy a link to this view", "aria-haspopup": why ? null : "dialog", "aria-disabled": why ? "true" : null }, [X.icon(["M9 15l6-6", "M10.500 6.500l1-1a4 4 0 0 1 6 6l-1 1", "M13.500 17.500l-1 1a4 4 0 0 1-6-6l1-1"])]);
    b.addEventListener("click", function (e) { e.stopPropagation(); if (why) { state.said = t; saidOut(); return; } PORTAL.late.ask("shell-linkcard", function () { PORTAL.linkcard(b, view, root); }); }); return b;
  }
  /*>app*/
