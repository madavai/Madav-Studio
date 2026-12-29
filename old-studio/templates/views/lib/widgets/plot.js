/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: plot
*/
// What every drawn chart asks, in the app and in a downloaded file alike (step CP1f, the faults a reviewer's own hands found on the charts):
// one code for both, so that neither draws otherwise. No engine, no page of its own.
//
//   less(name)     whether less of a measure is better, by its name: a cost, a delay, a complaint (English, French, Spanish); a measure that
//                  says what was saved, avoided or solved is not one. Every other measure: more is better
//   tone(up, less) the colour of a rise or a fall: the house's good or bad one
//   base(lo)       how much of the plot stands under the lowest column, in per cent: room for its figure where one is below zero
//   at(y, v)       where a figure stands at its own column's end, as a style: over it from zero up, under it below; y: how high a figure
//                  stands, in per cent of the plot
//   room(cols)     figures that would touch each other or lie over another's column are thinned out, once the chart has its size and again when that changes: a figure marked
//                  `v-key` or `v-end` goes first (the first, the last, the highest; a waterfall's whole ones), then the larger; one left out is said by the hover as ever
//   along(lo, hi)  a bar's track where figures may stand below zero: { zero: where zero is, x(v): where a figure ends, both in per cent of it, bar(v): the
//                  bar's own style from zero to its figure, to the left of it below zero }
//   instead(form, neg, o)  what a chart is drawn as where the figures asked of it stand below zero (`neg`) and its form cannot show them: { form, mode, say:
//                  one sentence for its foot }, or null. o: { split: in colours, full: to 100% }. One rule for the app and a file
//   scale(lo, hi, room)  a plot whose figures may stand below zero (step HF9, point F436; decision 10032): `lo`, `hi` its lowest and highest figure (zero is always among
//                  them), `room` how much of the plot it may fill, in per cent -> { lo, hi, zero: where zero stands, from the plot's foot, y(v): where a figure
//                  stands, col(v): a column's own style from zero to its figure, down from it below zero }. Nothing below zero: as every plot was before
//   scales(ends, room, foot)   the same for a chart of two scales, left and right (`ends`: { l: [lo, hi], r: [lo, hi] }): one zero line for both -> { zero, y(axis, v),
//                  col(axis, v) }; `foot`: how much of the room stays free under the lowest column where one is below zero, for its figure (`base`)
//   stand(from, to, neg)   a column's style from where it stands to its figure's end, one below zero under the line however small it is
//   range(fmt, lo, hi)   a scale in words: "up to 70"; where a figure stands below zero "from -90 to 70" (`Range`: with a capital first)
//   zeros(box, el, x0, x1, y0, y1)   a scatter's zero lines, across and up, where a point stands below zero
//   under(what)    what a gauge and a bullet say of a figure below zero: they start at zero, so nothing of them is filled (one sentence, the app's and a file's)
//   heat(v, hi, lo)  a heat map's cell: { v: how strong, 0 to 100, neg: below zero, drawn to its size in the colour of a fall }; lo: the lowest figure, where one is below zero
//   dots(keys, parts, name)  who a scatter or a bubble chart can place: `parts` [[a measure's name, its figures by member], ...], one for each way it is
//                       placed or sized; -> { on: the members with a figure in every one, said: who is left out and for which measure, or "" } (step HF9, F435)
//   smallest(n, name)   what a bubble chart says of the bubbles whose size stands below zero
//   months(ax, ks) an axis of months (`ks`: "2025-01" ...; anything else stands as it is): the year once, and as many names as stand whole
//   names(ax, ks, o) an axis of more than twelve names in the data's order (`o`): the same, any other stands as it is; `o` "time": an axis of weeks, quarters ...,
//                  however many
//   time(dim)      the period a chart over time runs by, told by its grouping's key: "month" -> "m", "month:q" -> "q" (PORTAL.periods.dim), "" of any other
//   spread(list)   which words of a drawing find room, the first ones first
//   told(svg, l, W) a map's figures over its bubbles, written again whenever the map's size changes: never smaller than a person can read (11 px), so on a small
//                  map fewer find room; l: [{ x, y, r: its bubble, t: the figure, neg }], the largest first; W: the map's own width
//   goes(tip, mark, hide)  the card shown over a mark is put away when the mark leaves the page or another page is opened
//   shade(pal, i)  the colour of a chart's i-th member, never one of another member's
//   inData(a, b)   the order "As in the data" (step OP1, decision 5980): two members by the place they first stand at in the rows. A member's key is that place, a month its own
//                  name, several groupings joined by "\u0001" or "|" one after the other; "~" (All others) last
//   apart(n, o)    how many members a form keeps apart before the rest go together: n, the largest; in the data's order 24, so that a chart of it is whole
//   atOnce(n, o)   how many stand in a chart before its arrows lead on: n; in the data's order 60, a chart of days whole
//   rest(list, n)  a list, largest first, of which n find room: { show, rest: the others }; one left over is shown as itself
//   fit(node, w)   a figure and its words in the middle of a ring whose hole is w per cent of it: never wider than the hole (.wg-mid)
//   mute(form, lab) whether the figures on a chart are switched off (point C43). `LATER`: the forms whose switch did nothing until step CP1b: there it is
//                  kept as "none", so that one kept as "off" before, which showed its figures all the same, opens as it was
PORTAL.plot = (function () {
  var LATER = { pie: 1, ring: 1, pie2: 1, treemap: 1, sun: 1, map: 1, heat: 1, funnel: 1, slicer: 1, timeline: 1, flow: 1 };
  function mute(form, lab) { return lab === "none" || (lab === "off" && !LATER[form]); }
  // what is measured is the head of the name, not every word in it: "Profit after tax" is a profit, "Tickets sold" are sold. A name is read up to its
  // first "after", "per", "by" ..., past an "of" that only counts ("Number of complaints"), and without what only counts or dates it ("Error rate",
  // "Costs (EUR)"). English says the head last, French and Spanish first. A word that is not known leaves more as better
  var W = function (s) { var o = {}; s.split(" ").forEach(function (x) { o[x] = 1; }); return o; };
  var LAST = W("cost costs expense expenses spend spending spent charge charges charged fee fees loss losses debt debts overrun overruns delay delays defect defects error errors fault faults failure failures complaint complaints incident incidents ticket tickets outage outages accident accidents injury injuries churn attrition refund refunds tax taxes waste scrap absence absences absenteeism downtime penalty penalties fine fines overtime backlog risk risks");
  var FIRST = W("co\u00fbt co\u00fbts d\u00e9pense d\u00e9penses frais charges perte pertes dette dettes retard retards d\u00e9faut d\u00e9fauts erreur erreurs panne pannes r\u00e9clamation r\u00e9clamations plainte plaintes incident incidents remboursement remboursements imp\u00f4t imp\u00f4ts taxe taxes d\u00e9chet d\u00e9chets absence absences p\u00e9nalit\u00e9 p\u00e9nalit\u00e9s amende amendes accident accidents "
    + "coste costes costo costos gasto gastos p\u00e9rdida p\u00e9rdidas deuda deudas retraso retrasos defecto defectos error errores aver\u00eda aver\u00edas queja quejas reclamaci\u00f3n reclamaciones incidente incidentes incidencia incidencias reembolso reembolsos impuesto impuestos residuo residuos ausencia ausencias multa multas accidente accidentes");
  var ANY = W("late overdue unpaid lost failed defective missed impay\u00e9 impay\u00e9s impay\u00e9e impay\u00e9es perdu perdus perdue perdues vencido vencidos vencida vencidas impagado impagados impagada impagadas perdido perdidos perdida perdidas");      // these say it of whatever they stand beside
  var OWN = W("profit profits gain gains earnings b\u00e9n\u00e9fice b\u00e9n\u00e9fices beneficio beneficios ganancia ganancias");      // "Profit and loss" is a profit; a lost one is not
  var GOOD = W("free sold saved saving savings avoided avoidance solved resolved closed handled processed fixed recovered reduced reduction reductions prevented vendu vendus vendue vendues \u00e9vit\u00e9 \u00e9vit\u00e9s \u00e9vit\u00e9e \u00e9vit\u00e9es \u00e9conomis\u00e9 \u00e9conomis\u00e9s \u00e9conomis\u00e9e \u00e9conomis\u00e9es r\u00e9solu r\u00e9solus r\u00e9solue r\u00e9solues trait\u00e9 trait\u00e9s trait\u00e9e trait\u00e9es r\u00e9cup\u00e9r\u00e9 r\u00e9cup\u00e9r\u00e9s r\u00e9cup\u00e9r\u00e9e r\u00e9cup\u00e9r\u00e9es "
    + "vendido vendidos vendida vendidas ahorrado ahorrados ahorrada ahorradas evitado evitados evitada evitadas resuelto resueltos resuelta resueltas cerrado cerrados cerrada cerradas recuperado recuperados recuperada recuperadas");
  var COUNT = W("the a an rate rates ratio count counts number numbers total totals amount amounts sum value values share average mean avg percent percentage pct level levels volume hours hour days day minutes months ytd eur usd gbp chf net gross paid incurred reported open opened back made received raised logged actual forecast budgeted new all nombre taux total totale totaux montant somme valeur part moyenne niveau le la les l nb n\u00famero n\u00b0 tasa cantidad importe suma valor media nivel el los las");
  var STOP = /\s(?:after|before|per|by|in|from|for|to|with|without|excluding|excl|including|incl|versus|vs|against|net of|apr\u00e8s|avant|par|en|hors|sans|pour|avec|incluant|compris|ttc|despu\u00e9s|antes|por|sin|para|con|incluyendo|incluido|incluida|incluidos|incluidas)(?=\s).*$/, RO = null;
  function less(name) {
    var s = " " + String(name || "").toLowerCase().replace(/[(\[].*?[)\]]/g, " ").replace(/[^a-z\u00e0-\u00ff\u00b0]+/g, " ").trim() + " "; s = s.replace(STOP, " ");
    function words(x) { return x.split(" ").filter(function (w) { return w && !COUNT[w]; }); }
    var of = /^(.*?)\s(?:of|de|du|des|del|d)\s(.*)$/.exec(s), l = of ? words(of[1]) : words(s); if (of && !l.length) return less(of[2]); if (!l.length) return false;
    if (l.some(function (w) { return GOOD[w]; })) return false; if (l.some(function (w) { return OWN[w]; })) return l.some(function (w) { return ANY[w]; });
    return !!(LAST[l[l.length - 1]] || FIRST[l[0]] || l.some(function (w) { return ANY[w]; }));
  }
  function tone(up, lessGood) { return !!up === !lessGood ? "var(--good)" : "var(--bad)"; }
  function base(lo) { return lo < 0 ? 9 : 0; }
  function at(y, v) { return v < 0 ? "top:calc(" + (100 - y(v)) + "% + 2px)" : "bottom:calc(" + y(Math.max(0, v)) + "% + 2px)"; }
  function along(lo, hi) {
    lo = Math.min(0, lo); hi = Math.max(0, hi); var span = (hi - lo) || 1, z = -lo / span * 100; function x(v) { return Math.max(0, Math.min(100, (v - lo) / span * 100)); }
    return { zero: z, x: x, bar: function (v) { return (lo < 0 ? "margin-left:" + Math.min(z, x(v)) + "%;" : "") + "width:" + Math.abs(x(v) - z) + "%"; } };
  }
  // a column from where it stands to its figure's end, never thinner than can be seen: one below zero keeps that under the line (step R-Drawn-3), one above it over it
  function stand(from, to, neg) { var d = Math.abs(to - from); return "bottom:" + (neg && d < 0.6 ? Math.max(0, from - 0.6) : Math.min(from, to)) + "%;height:" + Math.max(0.6, d) + "%"; }
  function scales(ends, room, foot) {
    room = room || 100; foot = foot || 0; var k = {}, ax, dn = 0, up = 0, z;
    for (ax in ends) { var lo = Math.min(0, ends[ax][0] || 0), hi = Math.max(0, ends[ax][1] || 0), sp = (hi - lo) || 1; ends[ax] = [lo, hi]; dn = Math.max(dn, -lo / sp); up = Math.max(up, hi / sp); }
    z = dn ? dn / (dn + up) : 0;                                        // each scale has the room it asks for on both sides: one of figures below zero alone never leaves the other flat
    for (ax in ends) k[ax] = z ? Math.min(ends[ax][1] > 0 ? (1 - z) * room / ends[ax][1] : Infinity, ends[ax][0] < 0 ? z * room / -ends[ax][0] : Infinity) : room / (ends[ax][1] || 1);
    if (!z) foot = 0; room -= foot; for (ax in k) k[ax] = k[ax] * room / (room + foot);
    function y(ax, v) { return foot + Math.max(0, Math.min(room, z * room + (v || 0) * (isFinite(k[ax]) ? k[ax] : 0))); }
    return { zero: foot + z * room, y: y, per: function (ax) { return isFinite(k[ax]) ? k[ax] : 0; }, col: function (ax, v) { return stand(foot + z * room, y(ax, v), v < 0); } };
  }
  function scale(lo, hi, room) { var S = scales({ a: [lo, hi] }, room); return { lo: Math.min(0, lo || 0), hi: Math.max(0, hi || 0), zero: S.zero, y: function (v) { return S.y("a", v); }, col: function (v) { return S.col("a", v); } }; }
  function under(what) { return "Below zero: a " + what + " starts at zero, so nothing of it is filled."; }
  function heat(v, hi, lo) { var top = Math.max(hi || 0, -(lo || 0)); return v > 0 && top ? { v: Math.min(100, Math.max(6, Math.sqrt(v / top) * 100)), neg: false } : v < 0 && top ? { v: Math.min(100, Math.max(6, Math.sqrt(-v / top) * 100)), neg: true } : { v: 0, neg: false }; }
  function dots(keys, parts, name) {
    var on = [], out = []; keys.forEach(function (k) { var no = parts.filter(function (p) { return p[1][k] == null; }); if (!no.length) on.push(k); else out.push([name(k), " (" + no.map(function (p) { return p[0]; }).join(", ") + ")"]); });
    // the sentence, and its parts one by one, so each is said in the reader's language: a month in it, never a name (step HF11, F580)
    var says = out.length ? ["Not drawn, no figure:", " "].concat(out.slice(0, 3).reduce(function (l, x, i) { return l.concat(i ? ", " : [], x); }, []), out.length > 3 ? [" ", "and " + (out.length - 3) + " more"] : [], ".") : [];
    return { on: on, said: says.join(""), says: says };
  }
  function smallest(n, name) { return n + (n === 1 ? " bubble stands" : " bubbles stand") + " below zero in " + name + ": a size cannot show that, so " + (n === 1 ? "it is" : "they are") + " drawn at the smallest."; }
  // a scatter's zero lines, across and up, where a point stands below zero (`el`: the place's own maker of an element)
  function zeros(box, el, x0, x1, y0, y1) { if (y0 < 0) box.appendChild(el("i", { cls: "wg-zero", style: "bottom:" + (-y0 / ((y1 - y0) || 1) * 100).toFixed(2) + "%" })); if (x0 < 0) box.appendChild(el("i", { cls: "wg-zero wg-zup", style: "left:" + (-x0 / ((x1 - x0) || 1) * 100).toFixed(2) + "%" })); return box; }
  function Range(fmt, lo, hi) { return range(fmt, lo, hi).replace(/^./, function (c) { return c.toUpperCase(); }); }
  function range(fmt, lo, hi) { return lo < 0 ? "from " + fmt(lo) + " to " + fmt(hi) : "up to " + fmt(hi); }
  var CANNOT = { pie: "pie", ring: "ring", pie2: "pie", treemap: "tree map", sun: "sunburst", radar: "radar" };
  function instead(form, neg, o) {
    if (!neg) return null; o = o || {};
    if (CANNOT[form]) return { form: "bars", mode: "", say: "Shown as bars: a " + CANNOT[form] + " cannot show figures below zero." };
    if (form === "pareto") return { form: "columns", mode: "", say: "Shown as columns: a running share cannot hold figures below zero." };
    if (form === "area" && o.split) return { form: "line", mode: "", say: "Shown as lines: a stacked area cannot show figures below zero." };
    return o.split && o.full && (form === "columns" || form === "bars") ? { form: form, mode: "", say: "Shown stacked, not to 100%: some figures stand below zero." } : null;
  }
  // a radar's drawing keeps room at its sides for the names, each in two lines at most, cut with dots where even those are too short (F17)
  function spoke(sv, name, x, y, cx) {
    var w = name.split(/\s+/), l = [""], N = 13; w.forEach(function (p) { var i = l.length - 1; if (l[i] && (l[i] + " " + p).length > N && l.length < 2) l.push(p); else l[i] = (l[i] ? l[i] + " " : "") + p; }); l = l.map(function (p) { return p.length > N ? p.slice(0, N - 1).trim() + "\u2026" : p; });
    var t = sv("text", { "class": "wg-rlab", "text-anchor": x > cx + 4 ? "start" : x < cx - 4 ? "end" : "middle", "dominant-baseline": "middle" });
    l.forEach(function (p, i) { var s = sv("tspan", { x: x, y: (y + (i - (l.length - 1) / 2) * 8.5).toFixed(2) }); s.textContent = p; t.appendChild(s); }); return t;
  }
  // whether a place of a radar has a figure, the app's and a file's one rule: none in its rows (null) has no corner and no dot. With the years in the colours (`years`) neither has
  // one no row stands for (undefined: a month still to come beside last year's; step CP1b, point C40); split by any other field that is drawn at the middle, as it always was
  function has(v, years) { return years ? v != null : v !== null; }
  function unsaid(n) { return n ? n + (n === 1 ? " member stands" : " members stand") + " below zero and " + (n === 1 ? "is" : "are") + " not shown." : ""; }
  function rest(list, n) { return list.length <= n + 1 ? { show: list, rest: [] } : { show: list.slice(0, n), rest: list.slice(n) }; }
  function inData(a, b) {
    var x = String(a).split(/[\u0001|]/), y = String(b).split(/[\u0001|]/), i, d;
    for (i = 0; i < Math.max(x.length, y.length); i++) {
      if (x[i] === y[i]) continue; if (x[i] === "~" || y[i] === undefined) return 1; if (y[i] === "~" || x[i] === undefined) return -1;
      d = x[i] - y[i]; return d === d ? d : x[i] < y[i] ? -1 : 1;
    }
    return 0;
  }
  function said(o) { return o && typeof o === "object" ? o.sort : o; }      // an order in words, or as a file hands it (PORTAL.order's keys)
  function apart(n, o) { return said(o) === "data" && n ? 24 : n; }
  function atOnce(n, o) { return said(o) === "data" ? 60 : n; }
  function fit(node, w) {
    node.style.setProperty("--n", String(Math.max(1, node.firstChild.textContent.length))); node.style.setProperty("--hole", String(w)); return node;
  }
  // every reading first, then every writing: one layout for all the charts whose size changed. Measured in the chart's own units (`k`: it may be
  // drawn smaller, as on a slide), a column by its place in the layout and not as it rises
  function thin(list) {
    list.forEach(function (cols) { [].forEach.call(cols.querySelectorAll(".v-off"), function (n) { n.classList.remove("v-off"); }); });
    var W0 = window.innerWidth <= 640, near = W0 ? -0.5 : -2;      // on a phone a figure is wider than its column: none brushes the next one (F218)
    var off = []; list.forEach(function (cols) {
      var B = cols.getBoundingClientRect(), k = B.width ? cols.offsetWidth / B.width : 1, bars = [], got = [], kept = [];
      [].forEach.call(cols.children, function (c) {
        if (!c.classList.contains("col")) return;
        [].forEach.call(c.children, function (n) {
          if (n.classList.contains("v")) { var r = n.getBoundingClientRect(); if (r.width) got.push({ n: n, c: c, at: n.hasAttribute("data-at"), l: (r.left - B.left) * k, r: (r.right - B.left) * k, t: (r.top - B.top) * k, b: (r.bottom - B.top) * k, key: /\bv-(key|end)\b/.test(n.className) ? 1 : 0, v: Math.abs(parseFloat(n.textContent.replace(/[^\d.]/g, ""))) || 0 }); }
          else if (/\b(sgs?|wg-oc[sb])\b/.test(n.className)) { var x = c.offsetLeft + n.offsetLeft - n.offsetWidth / 2, y = c.offsetTop + n.offsetTop; bars.push({ c: c, l: x, r: x + n.offsetWidth, t: y, b: y + n.offsetHeight }); }
        });
      });
      function hits(x, o, a, d) { return x.l < o.r + a && o.l < x.r + a && x.t < o.b - d && o.t < x.b - d; }
      // side by side each figure is its own column's, and never read as the neighbour's: on a phone it brushes no other column of its group either, nor leaves the drawing
      function mine(x, o) { var m = (x.l + x.r) / 2; return o.c === x.c && !(W0 && x.at && (m < o.l || m > o.r)); }
      function out(x) { return W0 && x.at && (x.l < -14 || x.r > cols.offsetWidth + 14); }
      got.sort(function (p, q) { return q.key - p.key || q.v - p.v; }).forEach(function (x) {
        if (out(x) || kept.some(function (o) { return hits(x, o, 2, 1); }) || bars.some(function (o) { return !mine(x, o) && hits(x, o, near, near + 2 ? 1 : 2); })) off.push(x.n); else kept.push(x);
      });
    });
    off.forEach(function (n) { n.classList.add("v-off"); });
  }
  function room(cols) {
    if (typeof ResizeObserver !== "function") return cols;
    if (!RO) RO = new ResizeObserver(function (es) {
      var l = es.map(function (e) { return e.target; }).filter(function (n) { if (!n.isConnected) RO.unobserve(n); return n.isConnected; });
      thin(l.filter(function (n) { return !n._told && !n.classList.contains("axis"); })); l.forEach(function (n) { if (n._told) write(n); else if (n.classList.contains("axis")) steps(n); });
    });
    RO.observe(cols);
    // measured before its typeface had come, a figure is as wide as another one's: read again once it has (no size changes then, so nothing else would say so)
    var F = document.fonts; if (F && F.status === "loading") F.ready.then(function () { if (cols.isConnected) { RO.unobserve(cols); RO.observe(cols); } }); return cols;
  }
  // an axis of months: where a year follows each name ("Jan 25") the year stands once, under its January and under the first
  function months(ax, ks) {
    var M = /^\d{4}-\d\d$/, ys = {}, sp = ax.children; ks.forEach(function (k) { if (M.test(k)) ys[k.slice(0, 4)] = 1; });
    if (ks.filter(function (k) { return M.test(k); }).length < 2) return ax;
    var many = Object.keys(ys).length > 1, first = true; ax.classList.add("ax-m");
    ks.forEach(function (k, i) {
      var s = sp[i]; if (!s || !M.test(k)) return; s.setAttribute("data-m", k); var t = many ? /^(\D+?)\s*(\d\d|\d{4})$/.exec(s.textContent) : null; if (!t || t[2].slice(-2) !== k.slice(2, 4)) return;
      s.textContent = t[1]; if (first || k.slice(5) === "01") { var y = document.createElement("small"); y.textContent = k.slice(0, 4); s.appendChild(y); } first = false;
    });
    var end = ax.lastElementChild; if (end && !end.hasAttribute("data-m")) end.setAttribute("data-end", "");      // "Ends at", "Total": whole, the months it would touch give way (F215)
    return room(ax);
  }
  // an axis of many names that stand in the data's order (days, weeks): as many as stand whole, as an axis of months (step OP1)
  function time(dim) { var p = dim === "month" ? { g: "m" } : PORTAL.periods ? PORTAL.periods.part(dim) : null; return p ? p.g : ""; }
  function names(ax, ks, o) { o = said(o); if (o !== "time" && (o !== "data" || ks.length <= 12)) return ax; ax.classList.add("ax-m", "ax-n"); [].forEach.call(ax.children, function (s, i) { s.setAttribute("data-m", String(ks[i])); }); return room(ax); }
  // as many of its names as stand whole: each, or every second, third, fourth, sixth or twelfth, counted from a January
  function steps(ax) {
    var sp = [].filter.call(ax.children, function (s) { return s.hasAttribute("data-m"); }); if (sp.length < 2) return; sp.forEach(function (s) { s.classList.remove("ax-off"); });
    var cell = sp[1].offsetLeft - sp[0].offsetLeft, need = Math.max.apply(null, sp.map(function (s) { return s.scrollWidth > s.clientWidth ? s.scrollWidth : natural(s); })) + 6, jan = 0, n;
    sp.some(function (s, i) { if (s.getAttribute("data-m").slice(5) === "01") { jan = i; return true; } return false; });
    n = [1, 2, 3, 4, 6, 12].filter(function (x) { return x * cell >= need; })[0] || 12; if (n > 1) sp.forEach(function (s, i) { if ((i - jan) % n) s.classList.add("ax-off"); });
    if (ax.classList.contains("ax-n")) sp.forEach(function (s) { if (s.offsetLeft + (s.offsetWidth + natural(s)) / 2 > ax.clientWidth + ax.offsetLeft + 1) s.classList.add("ax-off"); });      // one that would run over the chart's edge gives way
    var end = ax.lastElementChild; if (!end.hasAttribute("data-end")) return; var from = end.offsetLeft + end.offsetWidth - natural(end) - 6;
    sp.forEach(function (s) { if (s.offsetLeft + (s.offsetWidth + natural(s)) / 2 > from) s.classList.add("ax-off"); });
  }
  var PEN = null;
  function natural(s) { var c = getComputedStyle(s); if (!PEN) PEN = document.createElement("canvas").getContext("2d"); PEN.font = c.fontWeight + " " + c.fontSize + " " + c.fontFamily; return Math.max.apply(null, [].map.call(s.childNodes, function (x) { return PEN.measureText(x.textContent).width; }).concat([0])); }
  // which of these words find room, the first ones first: each { x, y } its middle, { w, h } its size -> [true or false]
  function spread(list) { var got = []; return list.map(function (a) { var ok = !got.some(function (b) { return Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2; }); if (ok) got.push(a); return ok; }); }
  function told(svg, l, W) { svg._told = { l: l, W: W }; if (!svg.hasAttribute("data-told")) svg.setAttribute("data-told", JSON.stringify(l)); write(svg); return room(svg); }
  function write(svg) {
    var T = svg._told, k = (svg.clientWidth || T.W) / T.W, f = Math.max(16, 11 / k), at = [];
    if (svg._f === f) return; svg._f = f; [].forEach.call(svg.querySelectorAll(".wg-hubt"), function (n) { n.remove(); });
    T.l.forEach(function (a) {
      var w = a.t.length * f * 0.58, out = a.neg || w > 2 * a.r - 4; if (a.r <= 20) return;
      // a figure wider than its bubble stands only where it lies on no other one: whose it is would not be seen
      if (out && T.l.some(function (b) { return b !== a && Math.abs(a.x - b.x) < w / 2 + b.r * 0.7 && Math.abs(a.y - b.y) < f / 2 + b.r * 0.7; })) return;
      at.push({ x: Math.max(w / 2 + 2, Math.min(T.W - w / 2 - 2, a.x)), y: a.y, w: w, h: f * 1.2, t: a.t, out: out });
    });
    spread(at).forEach(function (ok, i) { if (!ok) return; var w = at[i], n = document.createElementNS("http://www.w3.org/2000/svg", "text"); n.setAttribute("class", "wg-hubt" + (w.out ? " out" : "")); n.setAttribute("text-anchor", "middle"); n.setAttribute("x", w.x.toFixed(1)); n.setAttribute("y", w.y.toFixed(1)); n.setAttribute("dy", "0.35em"); n.style.fontSize = f.toFixed(1) + "px"; n.textContent = w.t; svg.appendChild(n); });
  }
  // a legend at the left or the right of its chart: whatever legends it has, in one box beside the drawing (point C4)
  function sides(node) {
    [].forEach.call(node.querySelectorAll(".wg-body"), function (b) { var l = [].filter.call(b.children, function (x) { return x.classList.contains("legend"); }); if (!l.length) return; var box = document.createElement("div"); box.className = "wg-legs"; l.forEach(function (x) { box.appendChild(x); }); b.insertBefore(box, b.firstChild); b.classList.add("wg-sided"); }); return node;
  }
  // the card over a mark goes when its mark does (F221): another part of a chart, a filter, another page; the mark's own leaving is said to nobody then
  function goes(tip, mark, hide) {
    if (tip._goes) tip._goes(); var top = mark.getRootNode(), W = typeof MutationObserver === "function" ? new MutationObserver(look) : null;
    function off() { if (W) W.disconnect(); window.removeEventListener("hashchange", gone); tip._goes = null; }
    function gone() { off(); hide(); }
    function look() { if (tip.hidden) off(); else if (!mark.isConnected || !mark.getClientRects().length) gone(); }
    if (W && top) W.observe(top, { childList: true, subtree: true }); window.addEventListener("hashchange", gone); tip._goes = off;
  }
  // the colour of a chart's i-th member: the palette's own, then each again, paler, so that no two of its members wear the same
  function shade(pal, i) { return i < pal.length ? pal[i] : "color-mix(in srgb," + pal[i % pal.length] + " 45%,var(--panel))"; }
  return { LATER: LATER, mute: mute, has: has, said: said, less: less, tone: tone, base: base, at: at, along: along, scale: scale, scales: scales, stand: stand, range: range, Range: Range, zeros: zeros, under: under, dots: dots, smallest: smallest, heat: heat, instead: instead, RADAR: "-18 0 276 200", spoke: spoke, unsaid: unsaid, months: months, names: names, time: time, spread: spread, told: told, goes: goes, sides: sides, shade: shade, room: room, inData: inData, apart: apart, atOnce: atOnce, rest: rest, fit: fit };
})();
