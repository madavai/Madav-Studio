/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: goal
uses on PORTAL plot.js: plot
*/
// A figure and its goal (step GF1; points B18 and B46; the mock docs/briefs/mocks/goal-figure.html): one rule for the app and a downloaded
// file, so that neither judges or draws otherwise. Values in, values or a drawing out; no engine, no page of its own.
//
//   clean(d)       what a figure keeps of its goal, only what is not as it starts: { gk: "col" | "year" | "type" (nothing typed yet; none: typed, `target`), gm: the goal's
//                  measure, gb: [green from, amber from] in per cent, gs: "ring" | "line" | "words" (none: the bar), cw: "year" | "month" | "none", sm: 1 small }
//   on(d)          whether a figure is drawn here: it has a goal, a size, a way to show or something to compare with
//   has(d)         whether it has a goal;  kind(d): "type" | "col" | "year" | "none"
//   low(d, name)   whether lower is better: as chosen with the goal (`limit`), without one by the measure's name as every chart asks it (PORTAL.plot.less)
//   met(v, g, low) is the figure on the right side of its goal? low: lower is better
//   reach(v, g, low)   how much of the goal is reached, in per cent; null where a per cent means nothing (a goal or a figure not above zero)
//   rate(v, g, low, b) -> { tone: "g" | "a" | "r", word, pct, shown: the per cent as written (never 100 below the goal), off, over } or null
//   share(v, g, pct)   the figure as a share of its goal, with its sign ("−157%"), for a gauge, a figure, a scorecard, a forecast; pct writes a size in per cent
//   edge(v, low, fmt)  a border as its card says it, rounded to the better side: never a figure that has another colour
//   write(v, fmt)      a goal as it is said, with its decimals where fmt would round them away
//   from(g, low, b)    the figures the two borders come to: [green, amber]
//   months(asked, shown, had)   the months a goal of last year is of: those asked for (null: none was chosen, or every one: `some`), also where this year has no row in one of them (step R-Filter-1,
//                      F670); a month neither year holds is left out. shown: those with rows; had: every month that has rows, last year's too
//   some(asked, all)   the months asked for, null where they are every month of the data: nothing is chosen then
//   lacks(asked, list, v, say)  of the months asked for those last year has no figure in, said: "No figure in Oct 2025", or "" (none, or not one of them has any)
//   prior(shown, first) the months a year before those shown -> { list } or { why: "long" | "none" }; first: the data's first month
//   out(list, lacks)    whether one of these months stands in the data alone, not in the file at hand (`lacks`: those it does not hold): then nothing is counted from the rest (F233)
//   against(a, b, low, x)   the change of a figure as it is said: a the earlier one, b the later, each null where it has no figure; x: { a, b: their names, on, tip } -> { c: change, on, tip },
//                      { out: 1, on: "No figure in Mar" } where a side is blank (never a change from or to 0: step HF9, point F435), or null
//   chip(h, a, b, an, bn)   the same said beside a figure and its course: the small mark, or null; h(tag, attributes, children) makes an element
//   change(a, b, low)  from a to b -> { pct, dir: 1 | 0 | -1, tone: "g" | "r" | "" } or null
//   draw(x)        the figure drawn. x: { v, full: said on hover, sub, small, how, chg: { c: change's (none: its words alone), on: its words, tip }, r: rate's, said: "18,000 under 830,000", why: why
//                  there is no colour, lack: a line under it all, what last year has no figure in, at: how far along the bar the figure and its goal stand [0..1, 0..1], line: [figures], goal: the line's own height, ends: [first, last] }
PORTAL.goal = (function () {
  var NS = "http://www.w3.org/2000/svg";
  var SIGN = { g: ["M5 12.5l4.5 4.5L19 7.5"], a: ["M5 12h14"], r: ["M12 4l9 16H3z", "M12 10v4", "M12 17h.01"] };
  // how near a goal is, its borders, a change and the same months a year before stand in views/lib/widgets-goal-borders-change-same.js (step 40), reached through the bridge
  var RULES = PORTAL.cutWidgetsGoalBordersChangeSame.goalRules({ less: function (name) { return PORTAL.plot && PORTAL.plot.less && PORTAL.plot.less(name); } }),
    clean = RULES.clean, on = RULES.on, has = RULES.has, kind = RULES.kind, low = RULES.low, met = RULES.met, reach = RULES.reach, rate = RULES.rate, share = RULES.share, edge = RULES.edge, from = RULES.from, write = RULES.write, borders = RULES.borders, some = RULES.some, months = RULES.months, lacks = RULES.lacks, prior = RULES.prior, out = RULES.out, change = RULES.change, blank = RULES.blank, against = RULES.against;
  function num(v) { return typeof v === "number" && isFinite(v); }
  function chip(h, a, b, an, bn) {
    if (a == null || b == null) return h("div", { cls: "wg-spchg flat", title: bn + " on " + an }, [h("span", { text: blank(an, bn, a) })]);
    var c = change(a, b); if (!c) return null; var up = c.dir > 0, dn = c.dir < 0;
    return h("div", { cls: "wg-spchg " + (up ? "up" : dn ? "down" : "flat"), title: bn + " on " + an }, [h("span", { cls: "wg-spar", "aria-hidden": "true", text: up ? "\u2197" : dn ? "\u2198" : "\u2192" }), h("span", { text: (up ? "+" : dn ? "\u2212" : "") + said(c) + " on " + an })]);
  }
  function said(c) { return (c.pct >= 10 ? Math.round(c.pct) : c.pct.toFixed(1).replace(/\.0$/, "")) + "%"; }

  function el(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { if (at[k] == null) return; if (k === "text") n.textContent = at[k]; else n.setAttribute(k === "cls" ? "class" : k, at[k]); }); (kids || []).forEach(function (c) { if (c) n.appendChild(c); }); return n; }
  function sv(tag, at, kids) { var n = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); }); (kids || []).forEach(function (c) { n.appendChild(c); }); return n; }
  function ring(r) {
    var c = 2 * Math.PI * 24, t = sv("text", { x: 28, y: 32.5 }); t.textContent = r.shown > 999 ? ">999%" : r.shown + "%";
    return sv("svg", { viewBox: "0 0 56 56", "class": "wg-gor " + r.tone, role: "img", "aria-label": r.shown + "% of the goal" }, [sv("circle", { cx: 28, cy: 28, r: 24 }),
      sv("circle", { cx: 28, cy: 28, r: 24, "class": "on", "stroke-dasharray": (Math.min(100, r.pct) / 100 * c).toFixed(2) + " " + c.toFixed(2), transform: "rotate(-90 28 28)" }), t]);
  }
  function line(x) {
    var all = x.line.filter(num).concat(num(x.goal) ? [x.goal] : []), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), sp = (hi - lo) || 1, n = x.line.length;
    function y(v) { return (94 - (v - lo) / sp * 88).toFixed(2); }
    function at(i) { return i / (n - 1) * 100; }
    function runs(l) { var out = [], r = null; l.forEach(function (v, i) { if (!num(v)) { r = null; return; } if (!r) out.push(r = []); r.push(i); }); return out; }      // a month with no figure is a gap, never a point at 0 (step HF9, point F435)
    return el("div", { cls: "wg-gol" }, [sv("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", "class": "wg-spark", "aria-hidden": "true" }, (num(x.goal) ? [sv("path", { d: "M0 " + y(x.goal) + "H100", "class": "wg-god" })] : [])
      .concat([sv("path", { d: runs(x.line).map(function (r) { return r.length === 1 ? "M" + (at(r[0]) - 1.5).toFixed(2) + " " + y(x.line[r[0]]) + "h3" : "M" + r.map(function (i) { return at(i).toFixed(2) + " " + y(x.line[i]); }).join("L"); }).join(""), "class": "wg-sp1" })]))]);
  }
  function bar(x) { return el("div", { cls: "wg-gob " + x.r.tone, role: "img", "aria-label": x.r.shown + "% of the goal" }, [el("i", { style: "width:" + (x.at[0] * 100).toFixed(2) + "%" }), el("u", { style: "left:" + (x.at[1] * 100).toFixed(2) + "%" })]); }
  function draw(x) {
    var r = x.r, rg = r && x.how === "ring" && r.pct != null, ln = (x.how === "line" || !x.small) && x.line && x.line.length > 1, c = x.chg;
    return el("div", { cls: "wg-go" + (x.small ? " wee" : "") + (rg ? " rg" + (String(x.v).length > 9 ? " lo" : String(x.v).length > 7 ? " md" : "") : ""), "data-how": x.how }, [
      el("div", { cls: "wg-gov", style: "--n:" + Math.max(4, String(x.v).length) }, [el("b", { text: x.v, title: x.full })]),
      c && !c.c && c.out ? el("p", { cls: "wg-goc" }, [el("span", { text: c.on })]) : null,
      c && c.c ? el("p", { cls: "wg-goc", title: c.tip }, [el("span", { cls: c.c.tone, text: (c.c.dir > 0 ? "\u2191 " : c.c.dir < 0 ? "\u2193 " : "") + said(c.c) }), document.createTextNode(" "), el("span", { text: c.on })]) : null,
      rg ? ring(r) : null,
      x.sub ? el("p", { cls: "wg-gos", text: x.sub }) : null,
      ln ? line(x) : null, ln && !x.small && x.ends ? el("div", { cls: "wg-spends" }, x.ends.map(function (t) { return el("span", { text: t }); })) : null,
      r && x.at && x.how === "bar" ? bar(x) : null,
      r ? el("p", { cls: "wg-gow " + r.tone }, [sv("svg", { viewBox: "0 0 24 24", "class": "icon", "aria-hidden": "true" }, SIGN[r.tone].map(function (d) { return sv("path", { d: d }); })), el("span", {}, [el("b", { text: r.word }), document.createTextNode(" "), el("span", { text: x.said })])]) : null,
      !r && x.why ? el("p", { cls: "wg-gow", text: x.why }) : null,
      x.lack ? el("p", { cls: "wg-gos", text: x.lack }) : null]);
  }
  return { clean: clean, on: on, has: has, kind: kind, low: low, met: met, reach: reach, rate: rate, share: share, edge: edge, from: from, write: write, borders: borders, some: some, months: months, lacks: lacks, prior: prior, out: out, change: change, against: against, chip: chip, said: said, draw: draw };
})();
