/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: colDraw, flow, flow.runs, spark
uses on PORTAL figures.js: figures
uses on PORTAL plot.js: plot
uses on PORTAL beside.js: beside
uses on PORTAL axes.js: axes
*/
// Columns, a line and an area, split or not, with a second line, a target, a what-if, a trend and their scale: one drawing for the app's
// charts and for the downloaded page's (HTML first; F108, F109 and F111: the page had four drawings of its own, and each knew less than the app's).
// It counts nothing and knows no page: it is handed what is counted and how the place that draws says, marks and presses things.
//
//   PORTAL.colDraw(K) -> draw(def, id, q, kind, line) -> the chart's body
//     def   the chart's description; q: { m: { label, fmt, full }, keys1, keys2, v1, cell, total }; kind: "columns" | "line" | "area";
//     line  { m, v1 }: a second measure on a scale of its own, or none
//     K     h (an element), text, text1 (a member's name), colours, legend, aimed (may this form show a target), good, aim, signed,
//           word (a word of a legend that puts its colour away), signedOf, page and pager (a long chart in parts), height, on, click, tip, press, monYear; and, where the app is edited, what a hand or a
//           step does with a mark: mark, litting, lit, hdName, hdBind, hdLegend, steerBind, steers
PORTAL.colDraw = function (K) {
  var SVG = "http://www.w3.org/2000/svg", none = function () { return false; }, still = function () {};
  var h = K.h, text = K.text, text1 = K.text1, colours = K.colours, legend = K.legend, good = K.good, aim = K.aim, signed = K.signed, signedOf = K.signedOf, press = K.press;
  var mark = K.mark || still, litting = K.litting || none, lit = K.lit || none, hdName = K.hdName || text1, hdBind = K.hdBind || still, hdLegend = K.hdLegend || still, steerBind = K.steerBind || still, steers = K.steers || none;
  function num(v) { return v || 0; }
  function show(m, v) { return v == null ? "\u2013" : m.fmt(v); }
  function whole(m, v) { return v == null ? "No figure" : m.full(v); }
  function monthly(def) { return def.dims.length === 1 && def.dims[0] === "month"; }
  function period(def) { return def.dims.length === 1 ? PORTAL.plot.time(def.dims[0]) : ""; }      // over time by which period ("m", "q" ...; step CP1b), "" where it is not
  return function (def, id, q, kind, line) {
    var m = q.m, n = period(def) ? PORTAL.plot.atOnce(24, def.sort) : def.n || PORTAL.plot.atOnce(12, def.sort), pg = K.page(id, n, q.keys1.length), keys = q.keys1.slice(pg * n, pg * n + n);
    var parts = q.keys2.length ? q.keys2 : [""], hid = q.hid || {}, col = colours(q.all2 || q.keys2, def, function (k) { return text(def.split, k, true); }), split = q.keys2.length > 0, side = split && def.mode === "side" && kind === "columns", full = split && def.mode === "full" && kind !== "line", stacked = split && kind !== "line" && !side && !q.ms;
    // one member of the split as a line while the others stay columns (`sln`, step R-Drawn-3): `LN` its key, `bars9` the others; a stack and the figure over it are then of the columns alone (`q.lv`)
    var LN = split && kind === "columns" ? PORTAL.axes.lineOf(def, parts, text) : null, bars9 = LN == null ? parts : parts.filter(function (b) { return b !== LN; }), tot = LN != null && stacked && q.lv ? q.lv : q.v1;
    function of(b) { return (q.ms && q.ms[b]) || m; }      // several measures beside each other (PORTAL.beside): each writes its figures its own way
    var GP = q.gap || {}, GP2 = q.gap2 || {}, RUNS = PORTAL.flow.runs(keys, GP);      // the lens a year before: a month with nothing there keeps its place, empty (point F135)
    // a member with no figure at all is a gap in a line and an area, never a point at 0 (step HF9, point F435): `q.gap` as the lens's, `q.gapc` a split line's own
    // cells ("member|part"), `line.gap` the second line's; each line runs through the places that hold a figure and breaks at the others
    var GC = q.gapc || {}, LG = line && line.gap || {}, ownGap = split && Object.keys(GC).length > 0;
    function runsOf(b) { if (!ownGap) return RUNS; var g = {}; keys.forEach(function (a) { if (GP[a] || GC[a + "|" + b]) g[a] = 1; }); return PORTAL.flow.runs(keys, g); }
    function raw(a, b) { var v = b === "" ? q.v1[a] : q.cell[a + "|" + b]; return v == null ? 0 : v; }
    var sums = {}; if (full) q.keys1.forEach(function (a) { sums[a] = parts.reduce(function (t, b) { return t + Math.abs(raw(a, b)); }, 0); });
    function val(a, b) { return full ? (sums[a] ? raw(a, b) / sums[a] * 100 : 0) : raw(a, b); }      // stacked to 100%: each part as its share of its column
    // the two ends of a group: a stack's parts above zero stand up from it, those below zero down from it (step CP1f); its figure stands at the end its total is on
    function ends(a) { var E = ends0(a), v; if (LN == null || GC[a + "|" + LN]) return E; v = val(a, LN); return [Math.min(E[0], v), Math.max(E[1], v)]; }
    function ends0(a) { var vs = bars9.map(function (b) { return val(a, b); }), S; if (!stacked) return [Math.min.apply(null, vs), Math.max.apply(null, vs)]; S = PORTAL.stack.signed(vs); return [S.lo, S.hi]; }
    function height(a) { var E = ends0(a); return stacked && num(tot[a]) < 0 ? E[0] : E[1]; }
    var T = !split && def.target != null && K.aimed(def) ? def.target : null, allv = [].concat.apply([], q.keys1.filter(function (a) { return !GP[a]; }).map(ends)), WI = def._wim || null;      // `WI`: each member's what-if figure, a mark beside the real one
    if (WI) q.keys1.forEach(function (k) { if (WI[k] != null) allv.push(WI[k]); });
    var HK = def._hk && kind === "columns" ? def._hk : null; if (HK) Object.keys(HK.v).forEach(function (k) { allv.push(HK.v[k]); });      // a what-if or a plan of its marks (plan steps CT4, TD3)
    // a straight line through the months (least squares), and what it says of the months ahead: a projection, drawn dashed
    var tr = null, fk = [], tl = [], TA = line && def.ta ? 1 : 0;      // beside a second measure it stands on the one chosen (`ta`), on that one's scale, over the months that have a figure (point C20)
    if (def.trend && period(def) && !split && q.keys1.length > 1 && !(line && hid[TA ? "=l" : "=c"])) {
      var N = q.keys1.length, ahead = def.trend === "line" ? 0 : +def.trend, none1 = GP; if (line) { none1 = {}; q.keys1.forEach(function (k) { if (GP[k] || (TA ? line.v1 : q.v1)[k] == null) none1[k] = 1; }); }
      tr = PORTAL.axes.trend(q.keys1, TA ? line.v1 : q.v1, none1, !line);
      if (tr && pg * n + n >= N) for (var f = 1, last = q.keys1[N - 1]; f <= ahead; f++) fk.push(last = PORTAL.periods.next(last));
      if (tr) for (var e = 0; e < N + fk.length; e++) (TA ? tl : allv).push(tr(e));
    }
    var hi = Math.max.apply(null, allv.concat([0, T || 0, def._hi || 0])), lo = Math.min.apply(null, allv.concat([0]));
    // a second measure's line stands on the columns' zero line, below it where its figure is below zero, each on a scale of its own (step HF9, point F436; PORTAL.plot.scales)
    // where a scale's ends are a person's own, both are laid by those (`ax`, PORTAL.axes; step R-Drawn-3): `LY`
    var L2 = null, S9 = def._sc && def._sc.k === "cols" ? def._sc : null, LY = null, ends9 = null; if (line) {
      if (S9) { lo = S9.lo; hi = S9.hi; }
      var l2 = q.keys1.map(function (a) { return num(line.v1[a]); }).concat(tl); L2 = { hi: S9 ? S9.l2 : Math.max.apply(null, l2.concat([0])), lo: S9 ? S9.l2l || 0 : Math.min.apply(null, l2.concat([0])), k: null }; ends9 = { lo: lo, hi: hi, l2: L2.hi, l2l: L2.lo };
      LY = PORTAL.axes.lay({ l: [lo, hi], r: [L2.lo, L2.hi] }, def.ax, 84, def.lab ? 0 : PORTAL.plot.base(-1)); if (!LY.typed) LY = null;
      if (LY) { lo = LY.ends.l[0]; hi = LY.ends.l[1]; } else if (lo < 0 || L2.lo < 0) { var Z2 = PORTAL.plot.scales({ c: [lo, hi], l: [L2.lo, L2.hi] }, 1), kc = Z2.per("c") || 1; lo = -Z2.zero / kc; hi = (1 - Z2.zero) / kc; L2.k = Z2.per("l"); }
    }
    var span = (hi - lo) || 1, B0 = PORTAL.plot.base(def.lab ? 0 : lo), H = 84 - B0;
    // the scale: from zero; fitted to the figures (a line only: a column that does not start at zero misleads); or logarithmic
    var logS = def.sc === "log" && lo >= 0 && hi > 0 && (!split || kind === "line");
    if (def.sc === "fit" && kind === "line") { var mn = Math.min.apply(null, allv.filter(function (v) { return v != null && !isNaN(v); })); if (mn > 0 && mn < hi) { lo = mn - (hi - mn) * 0.15; span = hi - lo; } }
    // the scale it was drawn on stands on it (`_sc`), and a second drawing over it is handed that one: the lens a year before, so half the figure is half as tall (F135); what is past its ends is cut there
    if (S9 && !line) { lo = S9.lo; hi = S9.hi; span = (hi - lo) || 1; B0 = S9.b; H = 84 - B0; logS = S9.log; }
    if (LY) logS = false; function y0(v) { if (LY) return LY.y("l", v); if (logS) return v > 0 ? Math.log(v + 1) / Math.log(hi + 1) * H : 0; return B0 + (v - lo) / span * H; }
    function y(v) { return S9 ? Math.max(0, Math.min(100, y0(v))) : y0(v); }                    // how high a figure stands, in percent of the plot
    var tops = keys.map(function (a) { return GP[a] ? -Infinity : height(a); }), peak = tops.indexOf(Math.max.apply(null, tops)), lows = keys.map(function (a) { return GP[a] ? Infinity : split && !stacked ? ends(a)[0] : height(a); }), there = keys.map(function (_, i) { return i; }).filter(function (i) { return !GP[keys[i]]; }), i1 = there[0], iN = there[there.length - 1], dip = lo < 0 ? lows.indexOf(Math.min.apply(null, lows)) : -1, hdAll = {}; q.keys1.forEach(function (k) { if (k !== "~" && q.v1[k] != null) hdAll[hdName(def, k)] = num(q.v1[k]); });
    var cols = h("div", { cls: "cols full wg-cols2" + (kind !== "columns" || line ? " drawn" : "") + (litting(def) ? " wg-litting" : ""), style: "--h:" + K.height(def) + "px" }); cols._sc = { k: "cols", lo: lo, hi: hi, b: B0, log: logS }; if (ends9) Object.keys(ends9).forEach(function (k) { cols._sc[k] = ends9[k]; });
    function path(svg, d, c, fill) { var e = document.createElementNS(SVG, "path"); e.setAttribute("d", d); e.setAttribute("style", fill === false ? "fill:" + c + ";stroke:none" : fill ? "fill:" + c + ";stroke:none;opacity:.85" : "fill:none;stroke:" + c); svg.appendChild(e); }
    function drawn() { var svg = document.createElementNS(SVG, "svg"); svg.setAttribute("class", "tr-svg"); svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true"); return svg; }
    var xs = keys.concat(fk).map(function (_, i) { return (i + 0.5) / (keys.length + fk.length) * 100; });
    function through(vals, yy, run) { return PORTAL.flow(run.map(function (i) { return [xs[i], 100 - yy(vals[i])]; })); }
    function back(vals, yy, run) { return PORTAL.flow(run.map(function (i) { return [xs[i], 100 - yy(vals[i])]; }).reverse(), "L"); }
    if (kind !== "columns" && keys.length) {
      var svg = drawn();
      if (kind === "area") {
        var floor = keys.map(function () { return 0; });
        // stacked, each part is drawn from zero to its own top, the highest first and the base last over it (PORTAL.stack, plan step
        // U15f), in one group of the areas' transparency: two areas never meet at an edge, so no seam shows
        var TOPS = keys.map(function (a) { return PORTAL.stack.tops(parts.map(function (b) { return val(a, b); })); }), grp = svg;
        if (stacked && parts.length > 1) { grp = document.createElementNS(SVG, "g"); grp.setAttribute("style", "opacity:.85"); svg.appendChild(grp); }
        (stacked ? PORTAL.stack.order(parts.length) : parts.map(function (_, j) { return j; })).forEach(function (j) {
          var b = parts[j], topv = keys.map(function (a, i) { return stacked ? TOPS[i][j] : val(a, b); });
          // one member only: an area has no width, so it is drawn as a column
          var RB = stacked ? RUNS : runsOf(b);
          if (!GP2[b]) (keys.length === 1 ? (RB.length ? [[0]] : []) : RB).forEach(function (run) {
            if (q.ms && keys.length > 1) path(grp, through(topv, y, run), col[b]);      // areas over each other, never stacked: each with its own line, so that none is hidden
            path(grp, keys.length === 1 ? "M30 " + (100 - y(topv[0])).toFixed(2) + "L70 " + (100 - y(topv[0])).toFixed(2) + "L70 " + (100 - y(floor[0])).toFixed(2) + "L30 " + (100 - y(floor[0])).toFixed(2) + "Z" : through(topv, y, run) + back(floor, y, run) + "Z", split ? col[b] : "var(--acc)", grp === svg); if (q.ms) grp.lastChild.style.opacity = ".34"; });
        });
      } else parts.forEach(function (b) {
        var vals = keys.map(function (a) { return val(a, b); });
        if (!GP2[b]) (keys.length === 1 ? (runsOf(b).length ? [[0]] : []) : runsOf(b)).forEach(function (run) { path(svg, keys.length === 1 ? "M30 " + (100 - y(vals[0])).toFixed(2) + "L70 " + (100 - y(vals[0])).toFixed(2) : through(vals, y, run), split ? col[b] : "var(--acc)"); });
      });
      cols.appendChild(svg);
    }
    if (LY) PORTAL.axes.zeros(LY, h).forEach(function (z) { cols.appendChild(z); }); else if (lo < 0) cols.appendChild(h("i", { cls: "wg-zero", style: "bottom:" + y(0) + "%" }));
    if (T != null && !(LY && LY.cut("l", T))) cols.appendChild(h("i", { cls: "wg-aim", style: "bottom:" + y(T) + "%" }));       // named above the chart, where no figure stands
    var colEls = [];
    // a figure past the end of a scale a person set is cut there with a mark; one that does not start at nought says so where it starts (`on`: a column stands there)
    function cuts(c, s, v, how, tone, on) { if (on && LY.off(s)) c._cut = (c._cut || []).concat([PORTAL.axes.mark(LY.y(s, 0), LY.off(s), tone, true)]); if (how) c._cut = (c._cut || []).concat([PORTAL.axes.mark(LY.y(s, v), how, tone, on)]); }
    keys.forEach(function (a, i) {
      var c = h("button", { cls: "col abs" + (K.on(def, a) ? " on" : "") + (lit(def, a) ? " lit" : ""), type: "button" }), v0 = q.v1[a]; mark(c, def, a, v0);
      // which figure the group's label shows (PORTAL.figures.labels, plan step NF1): stacked or not split, the group's total at the
      // top of its stack; side by side or split lines, each series its own figure where its mark stands, never the total of all series
      // beyond twelve the first, the last, the highest and the lowest below zero say theirs; of split lines the lowest one's own (F214)
      var few = keys.length <= 12, key = i === i1 || i === iN || i === peak, deep = !few && i === dip, own = split && !stacked && !side;
      if (!GP[a] && !(LN != null && tot[a] == null)) (few || key ? [false] : []).concat(deep && (own || !key) ? [true] : []).forEach(function (low) { PORTAL.figures.labels(split ? bars9.map(function (b) { return GC[a + "|" + b] && !stacked ? null : q.cell[a + "|" + b]; }) : [v0], split && !stacked ? "own" : stacked ? "stack" : "one",
        side ? { max: keys.length <= 6 ? bars9.length : 1, long: true } : low ? { max: 1, low: true } : { max: few ? parts.length : 1, gap: span * 0.07 }).forEach(function (L) {
        var vk = key ? "v v-key" : "v";      // the first, the last and the highest: on a phone they alone keep their figure, so none runs into another (step PHN3b)
        c.appendChild(L.total ? h("span", { cls: vk, style: PORTAL.plot.at(y, tops[i]), text: show(m, tot[a]) })
          : h("span", { cls: vk, "data-at": side ? "" : null, style: PORTAL.plot.at(y, val(a, bars9[L.i])) + (side ? ";left:" + ((L.i + 0.5) / bars9.length * 100).toFixed(2) + "%" : ""), text: show(split ? of(bars9[L.i]) : m, L.v) }));
      }); });
      if (kind === "columns" && stacked) {
        // the parts of a stacked column by the one rule (PORTAL.stack, plan step U15f): one stack from zero to the column's top, each
        // part drawn from the stack's base to its own top, the lower over the higher, so no seam shows between two parts at any size
        var SG = PORTAL.stack.signed(bars9.map(function (b) { return val(a, b); }));
        [[SG.up, SG.hi, ""], [SG.down, SG.lo, " neg"]].forEach(function (x) {
          if (x[0].total > 0) c.appendChild(h("div", { cls: "sgs" + x[2], style: "bottom:" + y(Math.min(0, x[1])) + "%;height:" + Math.abs(y(x[1]) - y(0)) + "%" }, x[0].parts.map(function (p, k) {
            return h("div", { cls: "sg" + (k === (x[2] ? 0 : x[0].parts.length - 1) ? " top" : ""), style: "--c:" + col[bars9[p.i]] + ";height:" + p.top + "%;z-index:" + p.z }); })));
        });
      } else if (kind === "columns") {
        var from = 0, lastSg = null;
        bars9.forEach(function (b, sx) {
          var v = val(a, b); if (!v && !(LY && q.v1[a] != null && (LY.off("l") || LY.cut("l", 0)))) return;
          var lowv = stacked ? from : Math.min(0, v), topv = stacked ? from + v : Math.max(0, v); if (stacked) from = topv;
          var tone = split ? col[b] : (!good(def, v) && T != null ? "var(--bad)" : v < 0 ? PORTAL.plot.tone(false, PORTAL.plot.less(m.label)) : "var(--acc)");
          var how = LY ? LY.cut("l", v) : 0, at9 = LY ? LY.col("l", v) : v < 0 && line ? PORTAL.plot.stand(y(topv), y(lowv), true) : "bottom:" + y(lowv) + "%;height:" + Math.max(0.6, y(topv) - y(lowv)) + "%";
          if (LY && (how || LY.off("l"))) cuts(c, "l", v, how, tone, !!at9); if (!at9) return;
          c.appendChild(lastSg = h("div", { cls: "sg" + (!stacked ? " top" : "") + (v < 0 ? " neg" : ""), style: "--c:" + tone + ";" + at9 + (side ? ";left:" + ((sx + 0.5) / bars9.length * 100).toFixed(2) + "%;width:" + Math.max(6, 84 / bars9.length).toFixed(1) + "%" : "") }));
        });
        if (lastSg) lastSg.classList.add("top");            // the highest layer that has a figure closes the column
      }
      if (kind !== "columns" && !GP[a]) { var cumv = 0; parts.forEach(function (b) { if (GP2[b] || GC[a + "|" + b]) return; var pv = val(a, b); cumv += pv; c.appendChild(h("i", { cls: "wg-pt", style: "--c:" + (split ? col[b] : "var(--acc)") + ";bottom:" + y(stacked ? cumv : pv) + "%" })); }); }      // a dot at every figure of a line
      if (LN != null && !GP[a] && q.cell[a + "|" + LN] != null) c.appendChild(h("i", { cls: "wg-pt", style: "--c:" + col[LN] + ";bottom:" + y(val(a, LN)) + "%" }));
      if (WI && WI[a] != null) c.appendChild(h("i", { cls: "wg-wm", style: "bottom:" + y(WI[a]) + "%" }));
      var hm = HK && HK.v[a] != null ? h("i", { cls: "wg-wm wg-hdm", style: "bottom:" + y(HK.v[a]) + "%" }) : null; if (hm) c.appendChild(hm);
      if (steers(def, String(a))) c.classList.add("wg-steer");      // the month that steers the page (CT7)
      colEls.push(c);
      var lines = split ? parts.map(function (b) { var v = q.cell[a + "|" + b]; return v ? [text(def.split, b), " ", of(b).full(v)] : q.ms ? [text(def.split, b), " ", whole(of(b), GC[a + "|" + b] ? null : v)] : ""; }) : [];
      if (!q.ms) lines.push([split ? tot !== q.v1 ? "Total of the columns" : q.off ? "Total of those shown" : "Total" : "", split ? " " : "", whole(m, GP[a] ? null : tot[a])]);
      if (LY && v0 != null && LY.cut("l", v0)) lines.push([m.label, ", ", PORTAL.axes.told(LY.cut("l", v0))]); (c._cut || []).forEach(function (x) { c.appendChild(x); });
      if (line) lines.push(line.m.app ? line.m.label + " " + whole(line.m, LG[a] ? null : line.v1[a]) : [line.m.label, " ", whole(line.m, LG[a] ? null : line.v1[a])]);      // (`app`: the whole line is the app's, no name in it)
      if (LY && !GP[a] && !LG[a] && line.v1[a] != null && LY.cut("r", line.v1[a])) lines.push([line.m.label, ", ", PORTAL.axes.told(LY.cut("r", line.v1[a]))]);
      if (T != null && v0 != null) lines.push((good(def, v0) ? "Meets the " : "Misses the ") + aim(def, m));
      if (WI && WI[a] != null) lines.push("What if: " + m.full(WI[a]) + " · " + signed(m, WI[a] - num(v0)));
      var fn = K.click(def, a); if (fn) lines.push("Click to show only this"); else { c.disabled = true; if (K.still) lines.push(K.still(def)); }
      if (HK && HK.v[a] != null) lines.push((HK.kind === "plan" ? "Plan, not data: " : "What if, not data: ") + m.full(HK.v[a]) + " · " + signed(m, HK.v[a] - num(v0)));
      if (kind === "columns" && !split && !logS) (function (cc, aa, vv) { var mk0 = null; hdBind(cc, def, aa, { axis: "y", v0: vv, m: m, all: hdAll, per: function () { return span / Math.max(1, cc.clientHeight * H / 100); },
        show: function (v) { if (!mk0) { mk0 = cc.querySelector(".wg-hdm") || h("i", { cls: "wg-wm wg-hdm" }); cc.appendChild(mk0); } mk0.style.bottom = y(v) + "%"; } }); })(c, a, v0);
      K.tip(c, text1(def, a, true), lines); press(c, fn);
      cols.appendChild(c);
    });
    var y2 = null, yF = y, mF = TA ? line.m : m, trC = line ? (TA ? "var(--s2)" : "var(--acc)") : "";
    if (line) { var lk9 = L2.k, lhi9 = L2.hi || 1; y2 = function (v) { return LY ? LY.y("r", v) : Math.max(0, Math.min(100, lk9 != null ? y(0) + v * lk9 * H : Math.max(0, v) / lhi9 * H)); }; if (TA) yF = y2; }      // (`yF`, `mF`: the scale and the measure the trend stands on)
    if (line && hid["=c"]) [].forEach.call(cols.querySelectorAll(".col>.sg,.col>.sgs,.col>.v,.col>.wg-cut"), function (n) { n.remove(); });
    if (tr) {
      fk.forEach(function (k, j) {
        var v = tr(q.keys1.length + j), hw = LY ? LY.cut(TA ? "r" : "l", v) : 0, g = h("div", { cls: "col abs wg-fore", title: text(def.dims[0], k, true) + ": " + mF.full(v) + ", if the trend goes on" });
        g.appendChild(h("span", { cls: "v", style: PORTAL.plot.at(yF, v), text: show(mF, v) }));
        if (hw) g.appendChild(PORTAL.axes.mark(yF(v), hw, trC));
        if (TA && !hw) g.appendChild(h("i", { cls: "wg-pt", style: "--acc:var(--s2);bottom:" + yF(v) + "%" })); else if (TA) return void cols.appendChild(g);
        else if (kind === "columns") { var s9 = LY ? LY.col("l", v) : v < 0 && line ? PORTAL.plot.stand(y(0), y(v), true) : "bottom:" + y(Math.min(0, v)) + "%;height:" + Math.max(0.6, Math.abs(y(v) - y(0))) + "%"; if (s9) g.appendChild(h("div", { cls: "sg top" + (line && v < 0 ? " neg" : ""), style: s9 })); } else g.appendChild(h("i", { cls: "wg-pt", style: "bottom:" + y(v) + "%" }));
        cols.appendChild(g);
      });
      var svgT = drawn(), base = pg * n, e0 = document.createElementNS(SVG, "path");
      var yT = LY ? function (v) { return LY.at(TA ? "r" : "l", v); } : yF, dT = "M" + xs[0].toFixed(2) + " " + (100 - yT(tr(base))).toFixed(2) + "L" + xs[xs.length - 1].toFixed(2) + " " + (100 - yT(tr(base + xs.length - 1))).toFixed(2); if (LY) dT = PORTAL.axes.trim(dT, 16, 100 - LY.y("l", LY.ends.l[0])).line;
      e0.setAttribute("d", dT); if (trC) e0.setAttribute("style", "stroke:" + trC);
      svgT.classList.add("wg-trend"); if (dT) svgT.appendChild(e0); cols.appendChild(svgT); cols.classList.add("drawn");
    }
    if (LN != null) {      // a month in which it has no figure is a gap in its line
      var svgL = drawn(), noL = {}, onL = keys.map(function (a) { return num(q.cell[a + "|" + LN]); }); keys.forEach(function (a) { if (GP[a] || q.cell[a + "|" + LN] == null) noL[a] = 1; });
      PORTAL.flow.runs(keys, noL).forEach(function (run) { path(svgL, keys.length === 1 ? "M30 " + (100 - y(onL[0])).toFixed(2) + "L70 " + (100 - y(onL[0])).toFixed(2) : through(onL, y, run), col[LN]); }); svgL.classList.add("wg-over"); cols.appendChild(svgL); cols.classList.add("wg-lined", "drawn");
    }
    if (line && !hid["=l"] && keys.length) {                                      // the second measure, on a scale of its own
      var svg2 = drawn();
      var mine = keys.map(function (a) { return num(line.v1[a]); });
      var G2 = {}; keys.forEach(function (a) { if (GP[a] || LG[a]) G2[a] = 1; }); var RUNS2 = PORTAL.flow.runs(keys, G2);
      (keys.length === 1 ? (RUNS2.length && !(LY && LY.cut("r", mine[0])) ? [[0]] : []) : RUNS2).forEach(function (run) {
        if (LY && keys.length > 1 && run.some(function (i) { return LY.cut("r", mine[i]); })) { var d2 = PORTAL.axes.trim(through(mine, function (v) { return LY.at("r", v); }, run), 16, 100 - LY.y("r", LY.ends.r[0])).line; if (d2) path(svg2, d2, "var(--s2)"); return; }
        path(svg2, keys.length === 1 ? "M30 " + (100 - y2(mine[0])).toFixed(2) + "L70 " + (100 - y2(mine[0])).toFixed(2) : through(mine, y2, run), "var(--s2)"); });
      svg2.classList.add("wg-over"); cols.appendChild(svg2); cols.classList.add("wg-lined");
      mine.forEach(function (v, i) { var how2 = LY ? LY.cut("r", v) : 0; if (colEls[i] && !G2[keys[i]]) colEls[i].appendChild(how2 ? PORTAL.axes.mark(y2(v), how2, "var(--s2)") : h("i", { cls: "wg-pt", style: "--c:var(--s2);bottom:" + y2(v) + "%" })); });
    }
    var ax = h("div", { cls: "axis" }); keys.forEach(function (a) { ax.appendChild(h("span", { text: text1(def, a), title: text1(def, a, true) })); });
    fk.forEach(function (k) { ax.appendChild(h("span", { cls: "wg-forel", text: text(def.dims[0], k), title: text(def.dims[0], k, true) + ", projected" })); });
    if (monthly(def)) PORTAL.plot.months(ax, keys.concat(fk).map(K.seen || String)); else PORTAL.plot.names(ax, keys.concat(fk), period(def) ? "time" : def.sort);
    var body = h("div", { cls: "wg-body" });
    if (line && def.ax) body.appendChild(PORTAL.axes.head(h, def.ax, { l: { fmt: m.fmt, e: LY ? LY.said.l : [ends9.lo, ends9.hi] }, r: { fmt: line.m.fmt, e: LY ? LY.said.r : [L2.lo, L2.hi] } }));
    if (tr && line) body.appendChild(PORTAL.axes.legend(h, (TA ? line.m : m).label, trC, signedOf(TA ? line.m : m), tr, period(def), fk.length));
    else if (tr) body.appendChild(h("div", { cls: "legend" }, [h("span", {}, [h("i", { cls: "wg-dash" }), "Trend: " + signedOf(m).fmt((tr(1) - tr(0))) + " " + PORTAL.periods.a(period(def)) + (fk.length ? ", carried " + fk.length + " " + PORTAL.periods.many(period(def)) + " ahead" : "")])]));
    if (split) body.appendChild(legend(def, def.split, q.all2 || q.keys2, col, hid));
    var word = K.word || function (n) { return n; };      // the columns and the line of a chart of two: each word of its legend puts its own away (C4)
    if (line) body.appendChild(h("div", { cls: "legend" }, [word(h("span", {}, [h("i", { style: "--c:var(--acc)" }), m.label + " (columns)"]), def, "=c", m.label, ["=c", "=l"]), word(h("span", {}, [h("i", { style: "--c:var(--s2)" }), line.m.label + " (line, on its own scale, " + (LY && LY.said.r[0] ? "from " + line.m.fmt(LY.said.r[0]) + " to " + line.m.fmt(LY.said.r[1]) : PORTAL.plot.range(line.m.fmt, L2.lo, LY ? LY.said.r[1] : L2.hi)) + ")"]), def, "=l", line.m.label, ["=c", "=l"])]));
    if (T != null) body.appendChild(h("div", { cls: "legend" }, [h("span", {}, [h("i", { cls: "wg-dash" }), aim(def, m).replace(/^./, function (c) { return c.toUpperCase(); })])]));
    if (WI) body.appendChild(h("div", { cls: "legend wg-wmleg" }, [h("span", {}, [h("i", { cls: "wg-wmk" }), "What if " + m.fmt(def._wimT) + " · really " + m.fmt(num(q.total)) + ", " + signed(m, def._wimT - num(q.total))])]));
    if (HK) body.appendChild(hdLegend(def, m));
    if (q.off && split) body.appendChild(h("p", { cls: "wg-hint wg-away", text: PORTAL.beside.left(q, function (k) { return text(def.split, k, true); }) }));
    if (T != null) cols.classList.add("wg-lined");
    body.appendChild(h("div", {}, [PORTAL.plot.room(cols), ax]));
    steerBind(cols, def, keys.map(String));
    var pager = K.pager(id, pg, n, q.keys1.length); if (pager) body.appendChild(pager);
    return body;
  };
};
// A line through points as one flowing curve (the owner: "very smooth... fluidic flow"): it passes through every figure and
// never rises above or dips below the figures on either side of a point, so nothing is shown that the data does not hold.
PORTAL.flow = function (pts, lead) {
  var n = pts.length, d = [], t = [], i, out = (lead || "M") + pts[0][0].toFixed(2) + " " + pts[0][1].toFixed(2);
  if (n < 3) { for (i = 1; i < n; i++) out += "L" + pts[i][0].toFixed(2) + " " + pts[i][1].toFixed(2); return out; }
  for (i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / ((pts[i + 1][0] - pts[i][0]) || 1e-9));
  t.push(d[0]); for (i = 1; i < n - 1; i++) t.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2); t.push(d[n - 2]);
  for (i = 0; i < n - 1; i++) {
    if (!d[i]) { t[i] = 0; t[i + 1] = 0; continue; }
    var a = t[i] / d[i], b = t[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { s = 3 / Math.sqrt(s); t[i] = s * a * d[i]; t[i + 1] = s * b * d[i]; }
  }
  for (i = 0; i < n - 1; i++) {
    var w = (pts[i + 1][0] - pts[i][0]) / 3;
    out += "C" + (pts[i][0] + w).toFixed(2) + " " + (pts[i][1] + t[i] * w).toFixed(2) + " " + (pts[i + 1][0] - w).toFixed(2) + " " + (pts[i + 1][1] - t[i + 1] * w).toFixed(2) + " " + pts[i + 1][0].toFixed(2) + " " + pts[i + 1][1].toFixed(2);
  }
  return out;
};
// a figure's course under it (a tile "Figure and trend"), the app's and a downloaded page's one drawing (step HF9, point F435): `runs`, the points
// ("x y") of each stretch that holds figures side by side -> [[path, class]]: an area and a line a stretch; a month alone between two gaps is a short stroke.
// `zero`: where zero stands (0 to 100 from the top) where a month is below it: the area is filled from there, up to what is above and down to what is below (F436)
PORTAL.spark = function (runs, zero) {
  var out = [], foot = zero == null ? "100" : (+zero).toFixed(2);
  (runs || []).forEach(function (p) {
    if (!p.length) return;
    if (p.length === 1) { var x = parseFloat(p[0]), y = p[0].slice(p[0].indexOf(" ") + 1); out.push(["M" + Math.max(0, x - 1.5).toFixed(2) + " " + y + "L" + Math.min(100, x + 1.5).toFixed(2) + " " + y, "wg-sp1"]); return; }
    out.push(["M" + p.join("L") + "L" + parseFloat(p[p.length - 1]) + " " + foot + "L" + parseFloat(p[0]) + " " + foot + "Z", "wg-sp0"]); out.push(["M" + p.join("L"), "wg-sp1"]);
  });
  return out;
};
// the runs of places that stand side by side with a figure in them: [[0, 1, 2], [5, 6]] (`gap`: the places left empty)
PORTAL.flow.runs = function (keys, gap) { var out = [], r = null; keys.forEach(function (k, i) { if (gap && gap[k]) { r = null; return; } if (!r) out.push(r = []); r.push(i); }); return out; };
