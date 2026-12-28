// Where a chart's fields stand (step CP1; the owner, 23 December 2026: "like you did with the pivot table, make it so friendly to use:
// drag, drop, click options"). Rules of values alone: no page, no screen, no store. Which places a form has, which fields stand in them,
// what a field dropped, moved or taken out makes of the description, and the sentence of what the chart shows. The pivot has its own four
// boxes (PORTAL.pivot); every other form is here. The engine hands over what the data holds and checks what comes out by its own rules
// (`standOf`, `standPut`, widgets/options.js), so nothing is decided twice.
//
//   boxes(form)      -> [{ id, word, icon, takes: "word" | "fig" | "any", max, min, fix? }] in the order they are drawn; "filt", the filters, first, as the pivot has them
//                       (min: how many the form cannot do without; fix: the data gives it, such as a map's country)
//   read(d, more)    -> { ax: [{ k }], vals: [{ m, slot, ... }], sp: [{ k }], cols: [...], filt: [{ k, v: [names] }] }; `more`: fields put in the filters
//                       whose names are still to be ticked, kept by the place for the visit
//   move(d, a, K)    a: { f: the field, from: a box or "", i: its number there, to: a box or "", at: before which number (the end when none) }
//                       (swap: the first along the axis and the one in the colours change places)
//                       (a date dropped into the colours while it stands alone along the axis: Year beside itself, `sy`; step CP1b)
//                       K: { date(k): is it a date, years(d): can the form show years beside each other, dim(k), fig(k), own(k): a named measure's values, only: the one grouping a `fix` box takes, dims: groupings in all }
//                    -> { d } the description as it is then, { d, ask: k } a filter that now waits for its names, or { why } in words
//   cards(secs, d)   -> the options of `optsOf`, dealt into the panel's cards: [{ id, title, icon, fold, rows }]. An option of one field or one value
//                    stands in the card "part" and says whose it is (`at`: { box, i } or { box, k }): the place shows it while that part is in
//                    hand; every option is in one card and none is left out but the lists "One more", which the fields themselves are. A short
//                    choice gets its tiles (`tiles`: [[value, word, drawing or what it writes, said on hover]]), switches side by side one row
//                    (`kind` "flips")
//   part(k, d)       -> the box and the number the option `k` belongs to, or null
//   says(d, N)       -> the sentence as parts, [[words, a name?]]; N: { dim(k), val(v), only(k, names) }
PORTAL.stand = (function () {
  var IC = { ax: ["M4 20h16", "M4 20V4", "M9 20v-2", "M14 20v-2"], vals: ["M18 6V4H6l6 8-6 8h12v-2"], sp: ["M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3s0-3 2-3h3a3 3 0 0 0 3-3c0-5-4-9-9-9z", "M8 9h.01", "M12 7h.01", "M16 9h.01"], filt: ["M4 5h16l-6 8v6l-4-2v-4z"], cols: ["M4 5h16v14H4z", "M10 5v14", "M15 5v14"] };
  // a form's places: [box, its name, how many at most, how many at least]; at most 0: as many as a chart has groupings
  var AX = ["ax", "Along the axis", 0, 1], ONE = ["vals", "Value", 1, 1], SP = ["sp", "Split by colour", 1, 0], MANY = ["vals", "Values", 3, 1], STD = [AX, MANY, SP];
  // columns, bars, a line, an area and a radar hold two or three values beside each other, each a colour of its own (`xm`, PORTAL.beside): so no field in the colours then
  var BESIDE = { columns: 1, bars: 1, line: 1, area: 1, radar: 1 };
  var F = { columns: STD, bars: STD, line: STD, area: STD, radar: [["ax", "Around it", 0, 1], MANY, SP],
    pie: [["ax", "Slices", 0, 1], ONE], ring: [["ax", "Slices", 0, 1], ONE], pie2: [["ax", "Slices", 0, 1], ONE], stock: [["ax", "Along the axis", 1, 1], ["vals", "Highest, lowest, closing, opening", 4, 3]], treemap: [["ax", "Boxes", 0, 1], ["vals", "Size", 1, 1]], sun: [["ax", "Rings, from the inside", 2, 2], ONE],
    table: [["ax", "Rows", 0, 1], ["vals", "Values", 5, 1], ["sp", "Across", 1, 0]], heat: [["ax", "Down", 0, 1], ONE, ["sp", "Across", 1, 1]], map: [["ax", "Places", 1, 1, 1], ["vals", "Size", 1, 1]], fmap: [["ax", "Places", 1, 1], ONE],
    scatter: [["ax", "One dot for each", 0, 1], ["vals", "Across, then up", 2, 2]], bubble: [["ax", "One dot for each", 0, 1], ["vals", "Across, up, size", 3, 3]],
    combo: [AX, ["vals", "Columns, then the line", 2, 2]], mix: [AX, ["vals", "Values", 4, 2]], waterfall: [["ax", "Steps", 0, 1], ONE], bridge: [["ax", "Steps", 1, 1], ONE], funnel: [["ax", "Stages", 1, 1], ONE], pareto: [AX, ONE],
    hist: [["ax", "Counted, one for each", 0, 1], ONE], whisker: [["ax", "One box for each, then what is in it", 2, 2], ONE], slicer: [["ax", "Buttons", 0, 1], ONE], timeline: [["ax", "Along the axis", 1, 1, 1], ONE],
    keys: [["ax", "One line for each", 1, 1], ONE, ["cols", "Columns", 20, 0]], flow: [["ax", "One line for each", 1, 1]], lines: [["cols", "Columns", 30, 0]],
    figure: [ONE], gauge: [ONE], spark: [ONE], bullet: [ONE], fcast: [ONE], score: [["vals", "Values", 4, 1]], figs: [["vals", "Figures", 8, 1]] };
  // where each value of a form with a fixed number of them is kept, in the order its box shows them
  var SLOTS = { scatter: ["m2", "m"], bubble: ["m2", "m", "mz"], combo: ["m", "m2"] }, OWN = ["op", "mb", "per", "uname", "unit"];
  // a stock chart's figures, in the order its box shows them: the opening one may be missing (`hlo`, step CP2a)
  var HLOC = ["h", "l", "", "o"];
  function stocks(d) { var q = d.hlo || {}; return HLOC.map(function (s) { return { m: s ? q[s] || "" : q.q ? "" : d.m, slot: s ? "hlo." + s : "m" }; }).filter(function (v) { return v.m || v.slot !== "hlo.o"; }); }
  function kept(v) { return Array.isArray(v) ? v.slice() : v; }      // a filter's names, or its rule (step FL1)
  function some(v) { return Array.isArray(v) ? v.length > 0 : !!v; }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function boxes(form) {
    var L = F[form]; if (!L) return [];
    return [{ id: "filt", word: "Filters", icon: IC.filt, takes: "word", max: 20, min: 0 }].concat(L.map(function (b) { var o = { id: b[0], word: b[1], icon: IC[b[0]], takes: b[0] === "vals" ? (form === "figs" ? "any" : "fig") : b[0] === "cols" ? "any" : "word", max: b[2] || 5, min: b[3] }; if (b[4]) o.fix = true; return o; }));
  }
  function first(d) { var v = { m: d.m, slot: "m" }; OWN.forEach(function (k) { if (d[k]) v[k] = d[k]; }); return v; }
  function values(d) {
    if (d.form === "figs") return (d.figs || []).map(function (g) { return Object.assign({}, g); });
    if (d.form === "stock") return stocks(d);
    if (SLOTS[d.form]) return SLOTS[d.form].map(function (s, i) { var q = s === "m" ? first(d) : { m: d[s], slot: s }; if (d.form === "combo" && d.trend && i === (d.ta || 0)) q.tr = 1; return q; });
    var v = [first(d)];
    if (d.form === "table" || BESIDE[d.form]) (d.xm || []).forEach(function (k) { v.push({ m: k }); });
    if (d.form === "mix" || d.form === "score") (d.more || []).forEach(function (L) { v.push(d.form === "mix" ? { m: L.m, as: L.as || "line", axis: L.axis || "r" } : { m: L.m, goal: L.goal == null ? null : L.goal, low: !!L.low }); });
    if (d.form === "mix") { v[0].as = d.as0 || "columns"; v[0].axis = "l"; } else if (d.form === "score") { v[0].goal = d.target; v[0].low = !!d.limit; }
    if (d.form === "mix" && d.trend && v[d.ta || 0]) v[d.ta || 0].tr = 1;
    return v;
  }
  function read(d, more) {
    var o = {}; boxes(d.form).forEach(function (b) {
      if (b.id === "ax") o.ax = (d.dims || []).slice(0, b.max).map(function (k) { return { k: k }; });
      else if (b.id === "sp") o.sp = d.split ? [d.sy ? { k: d.split, y: 1 } : { k: d.split }] : [];
      else if (b.id === "vals") o.vals = values(d);
      else if (b.id === "cols") o.cols = (d.cols || []).map(function (c) { return d.form === "keys" ? { k: c[2] || c[0], c: c.slice() } : { k: c }; });
      else o.filt = Object.keys(d.f || {}).map(function (k) { return { k: k, v: kept(d.f[k]) }; }).concat((more || []).filter(function (k) { return !(d.f || {})[k]; }).map(function (k) { return { k: k, v: [] }; }));
    }); return o;
  }
  // the first value into its slots, with its formula where it has one
  function putFirst(d, v) { d.m = v.m; OWN.forEach(function (k) { d[k] = v[k] || ""; }); }
  // the trend of a chart of several figures moves with the one it stands on, and goes with it (`tr`, step R-Drawn-3)
  function trended(d, L) { if (!d.trend || (d.form !== "mix" && d.form !== "combo")) return; var i = L.map(function (v) { return !!v.tr; }).indexOf(true); if (i < 0) d.trend = ""; if (i > 0) d.ta = i; else delete d.ta; }
  function write(d, box, L) {
    if (box === "ax") {
      d.dims = L.map(function (e) { return e.k; }); delete d.lit;
      if (d.sy && !(d.dims.length === 1 && d.dims[0] === d.split)) { delete d.sy; if (d.dims.indexOf(d.split) >= 0) d.split = ""; else { d.pg = copy(d.pg || {}); d.pg[d.split] = "y"; } }      // the date left the axis: its years stay in the colours
    }
    else if (box === "sp") { if ((L.length ? L[0].k : "") !== d.split) delete d.sln; d.split = L.length ? L[0].k : ""; delete d.lit; delete d.sy; if (L.length && L[0].y) d.sy = 1; }
    else if (box === "cols") { if (L.length) d.cols = L.map(function (e) { return e.c || e.k; }); else delete d.cols; }
    else if (box === "vals") {
      if (d.form === "figs") { d.figs = L; return; }
      if (d.form === "stock") { d.hlo = { h: L[0].m, l: L[1].m, o: L[3] ? L[3].m : "" }; if (L[2].m) d.m = L[2].m; else d.hlo.q = 1; return; }
      trended(d, L);
      if (SLOTS[d.form]) { SLOTS[d.form].forEach(function (s, i) { if (s === "m") putFirst(d, L[i]); else d[s] = L[i].m; }); return; }
      putFirst(d, L[0]); var rest = L.slice(1);
      if (d.form === "table" || BESIDE[d.form]) { if (rest.length) d.xm = rest.map(function (v) { return v.m; }); else delete d.xm; }
      else if (d.form === "mix") { d.as0 = L[0].as || "columns"; d.more = rest.map(function (v) { return { m: v.m, as: v.as || "line", axis: v.axis || "r" }; }); }
      else if (d.form === "score") { d.target = L[0].goal == null ? null : L[0].goal; d.limit = !!L[0].low; d.more = rest.map(function (v) { return { m: v.m, as: "line", axis: "r", goal: v.goal == null ? null : v.goal, low: !!v.low }; }); }
    }
  }
  function made(v) { return !!(v.op || v.per); }
  function move(d0, a, K) {
    var d = copy(d0), B = {}, f = a.f, word = K.dim(f), to = a.to, from = a.from; boxes(d.form).forEach(function (b) { B[b.id] = b; });
    var S = read(d), T = B[to], W = B[from], at, moved, L, G;
    if ((to && !T) || (from && !W) || (!to && !from)) return { why: "This chart has no such place." };
    if (T && T.takes === "fig" && word && !(K.count && K.count(f))) return { why: "This place takes a figure. A field of words goes along the axis, in the colours or in the filters." };
    if (T && T.takes === "word" && !word) return { why: "A figure goes in the values." };
    if (T && T.fix && f !== K.only) return { why: d.form === "map" ? "A map shows the countries of the data." : "This chart runs over the months." };
    // the first along the axis and the one in the colours change places (one press; C1)
    if (a.swap) { if (d.sy) return { why: "Year stands beside its own date: there is nothing to change places with." }; if (!S.ax || !S.sp || !S.ax.length || !S.sp.length || B.ax.fix) return { why: "Only where both hold a field." }; moved = S.ax[0]; S.ax[0] = S.sp[0]; S.sp[0] = moved; write(d, "ax", S.ax); write(d, "sp", S.sp); return { d: d }; }
    // the filters: a field stands there with the names it keeps; one just put there waits for its names
    if (to === "filt") { if (from && from !== "filt" && S[from].length > W.min) { S[from].splice(a.i, 1); write(d, from, S[from]); } return d.f && d.f[f] ? { d: d } : { d: d, ask: f }; }
    if (from === "filt") { if (d.f) delete d.f[f]; if (!to) return { d: d }; from = ""; }
    if (!to) {      // taken out
      L = S[from]; if (L.length <= W.min) return { why: W.min > 1 ? "This chart needs " + W.min + " of them here. Put another in its place." : "This chart needs one here. Put another in its place." };
      if (d.form === "stock" && from === "vals" && a.i < 3) return { why: "This chart needs one here. Put another in its place." };
      L.splice(a.i, 1); if (from === "vals" && a.i === 0 && d.form === "mix") L[0].axis = "l"; write(d, from, L); return { d: d };
    }
    L = S[to]; at = a.at == null || a.at > L.length ? L.length : Math.max(0, a.at);
    if (from === to) {      // moved in its own place: before another, and where the number of them is fixed the two change places
      if ((SLOTS[d.form] || d.form === "stock") && to === "vals") { at = Math.min(at, L.length - 1); if (at > a.i && a.at != null && a.at < L.length) at--; moved = L[at]; L[at] = L[a.i]; L[a.i] = moved; }
      else { moved = L.splice(a.i, 1)[0]; L.splice(at > a.i ? at - 1 : at, 0, moved); }
      if (to === "vals" && SLOTS[d.form] && L.some(function (v, i) { return made(v) && SLOTS[d.form][i] !== "m"; })) return { why: "A measure of your own stays in its place here." };
      if (to === "vals" && (d.form === "table" || BESIDE[d.form]) && L.slice(1).some(made)) return { why: "A measure of your own stands first here." };
      if (to === "vals" && (d.form === "mix" || d.form === "score") && L.slice(1).some(made)) return { why: "A measure of your own stands first here." };
      if (to === "vals" && d.form === "mix") L[0].axis = "l";
      write(d, to, L); return { d: d };
    }
    if (to === "vals") {
      var own = K.own ? K.own(f) : null, v = d.form === "figs" ? (word ? { calc: "count", m: d.m, dim: f } : { calc: "total", m: f }) : own ? Object.assign({}, own) : { m: f };
      if (d.form === "stock") {      // four different columns: the first place that has none, else the one it is dropped on
        if (own) return { why: "This place takes a column of the data." }; if (L.some(function (x) { return x.m === f; })) return { why: "It stands here already." };
        var no = L.map(function (x) { return x.m; }).indexOf(""); if (a.at == null && no >= 0) at = no; if (at >= L.length && L.length < T.max) L.push({ m: f, slot: "hlo.o" }); else L[Math.min(at, L.length - 1)] = { m: f }; write(d, to, L); return { d: d };
      }
      if (d.form !== "figs" && !own && L.some(function (x) { return x.m === f && !made(x); })) return { why: "It stands here already." };
      if (L.length >= (BESIDE[d.form] && d.split ? 1 : T.max)) { at = Math.min(at, L.length - 1); if (d.form === "mix" || d.form === "score" || d.form === "figs" || d.form === "table" || (BESIDE[d.form] && !d.split)) return { why: "This place is full: " + T.max + " at most." };
        if (own && SLOTS[d.form] && SLOTS[d.form][at] !== "m") return { why: "A measure of your own stays in its place here." }; L[at] = v; }
      else { if (own && BESIDE[d.form]) { if (made(L[0])) L.shift(); at = 0; } if (own && at > 0) return { why: "A measure of your own stands first here." }; if (at === 0 && L.length && made(L[0])) at = 1; L.splice(at, 0, v); if (at === 0 && d.form === "mix" && L[1]) { v.as = L[1].as; v.axis = "l"; } }
      write(d, to, L); return { d: d };
    }
    if (to === "cols") {
      if (L.some(function (e) { return e.k === f; })) return { why: "It stands here already." };
      L.splice(at, 0, d.form === "keys" && word ? { k: f, c: ["main", "", f] } : d.form === "keys" ? { k: f, c: [f] } : { k: f }); if (L.length > T.max) return { why: "This place is full: " + T.max + " at most." };
      write(d, to, L); return { d: d };
    }
    if (to === "sp" && BESIDE[d.form] && S.vals.length > 1) return { why: "The colours show its values. Take out all but one of them first." };
    if (to === "sp" && K.date && K.date(f) && S.ax && S.ax.length === 1 && S.ax[0].k === f && K.years(d) && !(from === "ax" && L.length)) {      // the date itself, alone along the axis: this year beside last year (point C40)
      if (d.sy) return { why: "It stands here already." }; if (!L.length || from) { d.split = f; d.sy = 1; delete d.lit; if (d.pg && d.pg[f] === "y") { d.pg = copy(d.pg); delete d.pg[f]; } return { d: d }; }
    }
    if (to === "ax" && d.sy && f !== d.split) return { why: "Years beside each other need one field along the axis. Take Year out of the colours first." };
    // a field of words along the axis, or in the colours: it leaves where it stood; where the place is full the two change places
    if (L.some(function (e) { return e.k === f; })) return { why: "It stands here already." };
    var other = to === "ax" ? "sp" : "ax"; G = S[other] || []; var g = G.map(function (e) { return e.k; }).indexOf(f), all = (S.ax || []).length + (S.sp || []).length;
    if (L.length >= T.max && (T.max === 1 || T.max === T.min)) { at = Math.min(at, L.length - 1); moved = L[at]; L[at] = { k: f }; if (g >= 0) G[g] = moved; }
    else if (g >= 0 && G.length <= (B[other] ? B[other].min : 0)) { at = Math.min(at, L.length - 1); if (at < 0) return { why: "This chart needs one here. Put another in its place." }; moved = L[at]; L[at] = { k: f }; G[g] = moved; }
    else if (g < 0 && (all >= K.dims || L.length >= T.max)) return { why: "A chart has " + K.dims + " groupings at most, its colours counted." };
    else { L.splice(at, 0, { k: f }); if (g >= 0) G.splice(g, 1); }
    write(d, to, L); if (g >= 0) write(d, other, G); return { d: d };
  }
  // ---- the options in their cards
  var NONE = ["M5 19L19 5"], DOWN = ["M12 5v14", "M6 13l6 6 6-6"], UP = ["M12 19V5", "M6 11l6-6 6 6"], AIM = ["M12 5a7 7 0 1 0 .01 0z", "M12 10a2 2 0 1 0 .01 0z"], PEN = ["M4 20l4-1L19 8l-3-3L5 16z"];
  var CARD = [["part", "", null, 0], ["cmp", "Compare", ["M7 5v14", "M4 16l3 3 3-3", "M17 19V5", "M14 8l3-3 3 3"], 0, "cmp two.0 two.1 list run"], ["cols", "Columns", IC.cols, 0, "cols xm chg"],
    ["hlo", "Its figures", IC.vals, 0, "hlo.o hlo.h hlo.l m"],
    ["shape", "Shape", ["M4 4h7v7H4z", "M17 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z", "M7 13l4 7H3z", "M14 14h6v6h-6z"], 0, "mode p2.as p2.by p2.at bm.at bm.ap bm.nm fm.at fm.st"], ["axis", "Axis", IC.ax, 1, "sc grid ax."], ["fig", "Figures", ["M4 18l4-12h2l4 12", "M5.5 14h7", "M17 10v8", "M20 13l-3-3-2 2"], 1, "lab"],
    ["ref", "Lines to compare", ["M4 12h2", "M9 12h2", "M14 12h2", "M19 12h1", "M4 18l5-7 4 3 7-8"], 1, "target limit vs vsup"], ["trend", "Trend", ["M4 18L20 6", "M15 6h5v5"], 1, "trend ta"], ["order", "Order", ["M7 5v14", "M4 16l3 3 3-3", "M13 7h7", "M13 12h5", "M13 17h3"], 1, "sort sb hand. top tl topn n rank"],
    ["leg", "Title and legend", ["M5 6h3v3H5z", "M11 7.5h8", "M5 15h3v3H5z", "M11 16.5h8"], 1, "leg count"], ["fmt", "Numbers and months", ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M4 15h16"], 1, "nf dec df align nalign pas cf"],
    ["deep", "Going deeper", ["M4 5h16v14H4z", "M12 9v6", "M9 12l3 3 3-3"], 1, "drill sl multi slice"], ["what", "What if", ["M5 8h14", "M5 16h14", "M9 6v4", "M15 14v4"], 1, "what bd wa wb hd bdn bdr"], ["say", "Sentences under it", ["M5 5h14v10H9l-4 4z", "M8 9h8", "M8 12h5"], 1, "say"],
    ["outs", "Left out\u2060", ["M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0", "M6.5 6.5l11 11"], 1, "xf. xf.new lo.m lo.v"], ["look", "Look", IC.sp, 1, "look tone."], ["size", "Its size", ["M4 9V4h5", "M20 15v5h-5", "M4 4l6 6", "M20 20l-6-6"], 1, "size tall"]];
  // the cards a figure brings itself (its goal, its colours ...: step GF1): they stand as they are, each with a drawing; what they say at their right is theirs
  var AS_IS = { gtot: ["M4 5h16v14H4z", "M4 14h16", "M4 16.5h16"], goal: ["M12 4a8 8 0 1 0 .01 0z", "M12 8.5a3.5 3.5 0 1 0 .01 0z"], gcol: IC.sp, ghow: ["M4 10h16v5H4z", "M4 10h10v5H4z"], gcmp: ["M7 5v14", "M4 16l3 3 3-3", "M17 19V5", "M14 8l3-3 3 3"], gsize: ["M4 9V4h5", "M20 15v5h-5", "M4 4l6 6", "M20 20l-6-6"] };
  // a choice's tiles: its word under its drawing or what it writes; nothing named here is drawn as its option says it
  // the ways a value is worked out, in the order of its card (step CP1b, point C3)
  var WAYS = [["sum", "Sum"], ["avg", "Average"], ["count", "Count"], ["diff", "Different"], ["min", "Smallest"], ["max", "Largest"]];
  // Each word and each sign stands under the value it is for, never by its place in the row: a form that leaves a choice out, or a figure that has one more width, moves no word
  var TILE = {
    ag: { sum: "Sum", div: "Divided", avg: "Average", count: "Count", diff: "Different", min: "Smallest", max: "Largest" },
    pg: { d: "Day", w: "Week", m: "Month", q: "Quarter", y: "Year" },
    "bm.at": { "": "World", figs: "Figures" },
    "fm.st": { "": "Equal count", even: "Even steps" },
    mode: { "": "Stacked", full: "To 100%", side: "Side by side" },
    sort: { value: "Largest first", name: "By name", data: "As in the data", by: "Another figure", hand: "By hand" },
    leg: { "": "Under it", a: "Over it", l: "At the left", r: "At the right", off: "Hidden" },
    nf: { "": "Auto", num: "Number", k: "Thousands", mil: "Millions", cur: "Currency", acc: "Accounting" },
    dec: { "": "Auto", "0": "None", "1": "One", "2": "Two" },
    sc: { "": "From zero", fit: "Fitted", log: "Growing" },
    align: { "": "Auto", l: "Left", c: "Centre", r: "Right" },
    nalign: { "": "Auto", l: "Left", c: "Centre", r: "Right" },
    cf: { "": "None", bars: "Bars", scale: "Scale", icons: "Marks" },
    look: { "": "Flat", "3d": "3D" },
    tall: { low: "Low", "": "Standard", high: "Tall" },
    size: { w2: "A sixth", w3: "A quarter", w4: "A third", w6: "Half", w8: "Two thirds", w12: "Full width" },
    limit: { "0": "A target", "1": "A limit" },
    hd: { "": "Nothing", what: "What if", pour: "Pour" },
    twice: { "0": "Once", "1": "In each" },
    run: { "0": "Monthly", "1": "Runs on" },
    list: { "0": "Steps", "1": "A list" },
    as: { columns: "Columns", line: "A line", area: "An area" },
    "p2.as": { pie: "A second pie", bar: "A bar" },
    "p2.by": { share: "Its share", n: "How many" },
    axis: { l: "Left", r: "Right" },
    low: { "0": "Goal", "1": "Limit" }
  };
  var SIGN = {
    ag: { sum: "\u03a3", div: "\u00f7", avg: "x\u0304", count: "#", diff: "\u2260", min: "\u2193", max: "\u2191" },
    pg: { d: 1, w: 1, m: 1, q: 1, y: 1 },
    tl: { "0": "\u2191", "1": "\u2193" },
    "bm.at": { "": ["M12 4a8 8 0 1 0 .01 0z", "M4 12h16", "M12 4c-4 5-4 11 0 16c4-5 4-11 0-16"], figs: ["M4 9V4h5", "M15 4h5v5", "M20 15v5h-5", "M9 20H4v-5", "M12 10a2 2 0 1 0 .01 0z"] },
    "fm.st": { "": "=", even: ["M4 18h16", "M6 18v-3", "M11 18v-6", "M16 18V8"] },
    "p2.as": { pie: ["M8 6a6 6 0 1 0 .01 0z", "M18 9a3 3 0 1 0 .01 0z"], bar: ["M8 6a6 6 0 1 0 .01 0z", "M17 6h4v12h-4z", "M17 12h4"] },
    "p2.by": { share: "%", n: "#" },
    sc: { "": "0", fit: ["M4 8h16", "M4 16h16", "M12 8v8"], log: "log" },
    nf: { "": "A" },
    dec: { "": "A" },
    align: { "": ["M4 6h16", "M4 12h16", "M4 18h16"] },
    nalign: { "": ["M4 6h16", "M4 12h16", "M4 18h16"] },
    sort: { name: "A\u2013Z" },
    cf: { "": NONE },
    look: { "": ["M5 5h14v14H5z"], "3d": ["M5 9l7-4 7 4v7l-7 4-7-4z", "M5 9l7 4 7-4", "M12 13v7"] },
    limit: { "0": AIM, "1": ["M4 7h16", "M12 20V11", "M8 14l4-4 4 4"] },
    low: { "0": AIM, "1": ["M4 7h16", "M12 20V11", "M8 14l4-4 4 4"] },
    hd: { "": NONE, what: ["M12 4v16", "M8 8l4-4 4 4", "M8 16l4 4 4-4"], pour: ["M4 14h6v6H4z", "M14 14h6v6h-6z", "M7 10c0-5 10-5 10 0", "M14 8l3 3 3-3"] },
    twice: { "0": "1", "1": "+1" },
    run: { "0": ["M5 6h14v14H5z", "M5 10h14"], "1": ["M4 12h16", "M16 8l4 4-4 4"] },
    list: { "0": ["M4 20V14h4", "M8 14V9h4", "M12 9V5h8"], "1": ["M4 6h16", "M4 12h16", "M4 18h10"] },
    as: { columns: ["M5 20V10", "M12 20V4", "M19 20v-7"], line: ["M4 17l5-6 4 3 7-8"], area: ["M4 19l5-8 4 3 7-8v13H4z"] },
    axis: { l: ["M5 4v16", "M9 12h11"], r: ["M19 4v16", "M4 12h11"] }
  };
  var FLIP = { "bm.ap": ["Apart", ["M7 8a4 4 0 1 0 .01 0z", "M18 10a3 3 0 1 0 .01 0z"]], "bm.nm": ["Names", ["M5 19L10 5h2l5 14", "M7 14h8"]], grid: ["Gridlines", ["M4 7h16", "M4 12h16", "M4 17h16"]], lab: ["Figures", ["M7 20v-9h10v9z", "M10 6h4"]], rank: ["Its rank", "1."], chg: ["The change", ["M4 16l5-5 4 3 7-8", "M15 6h5v5"]], count: ["How many", "#"], drill: ["Go deeper", ["M4 5h16v14H4z", "M12 9v6", "M9 12l3 3 3-3"]], sl: ["Steers the page", ["M12 4a8 8 0 1 0 .01 0z", "M12 12v8", "M12 12L5 9", "M12 12l7-3"]],
    what: ["Sliders", ["M5 8h14", "M5 16h14", "M9 6v4", "M15 14v4"]], bd: ["A board", ["M4 5h4v14H4z", "M10 5h4v9h-4z", "M16 5h4v12h-4z"]], say: ["Say it", ["M5 5h14v10H9l-4 4z", "M8 9h8", "M8 12h5"]] };
  function part(k, d) {
    var m = /^(\w+)\.(\d)(\.\w+)?$/.exec(k), S = SLOTS[d.form] || ["m"];
    if (d.form === "stock" && k === "m") return null; if (/^(m|per|op|mb|uname|unit|name|calc|twice|as0)$/.test(k)) return { box: "vals", i: Math.max(0, S.indexOf("m")) }; if (k === "m2" || k === "mz") return { box: "vals", i: S.indexOf(k) };
    if (/^ag\./.test(k)) { var ai = values(d).map(function (v) { return v.m; }).indexOf(k.slice(3)); return ai < 0 ? null : { box: "vals", i: ai }; } if (k === "split" || k === "sln") return { box: "sp", i: 0 }; if (/^pg\./.test(k)) { var pi = (d.dims || []).indexOf(k.slice(3)); return pi < 0 ? { box: "sp", i: 0 } : { box: "ax", i: pi }; } if (/^f\./.test(k)) return { box: "filt", k: k.slice(2) }; if (k === "ap") return { box: "filt" }; if (!m) return null;
    return m[1] === "dim" ? { box: "ax", i: +m[2] } : m[1] === "more" ? { box: "vals", i: +m[2] + 1 } : m[1] === "figs" ? { box: "vals", i: +m[2] } : null;
  }
  function tiled(r) {
    if (r.kind !== "seg") return r; var k = TILE[r.k] ? r.k : r.k.indexOf("pg.") === 0 ? "pg" : r.k.indexOf("ag.") === 0 ? "ag" : r.k.replace(/^.*\./, "").replace(/^as0$/, "as"), W = TILE[k] || {}, G = SIGN[k] || {}, o = {}; Object.keys(r).forEach(function (x) { o[x] = r[x]; });
    o.tiles = r.opts.map(function (x) { var w = W[x[0]] || (typeof x[2] === "string" ? x[2] : x[1]); return [x[0], w, G[x[0]] || x[2] || w.slice(0, 2), x[1] === w ? "" : x[1]]; }); return o;
  }
  function cards(secs, d) {
    var all = [], out = [], took = {}, byK = {}; (secs || []).forEach(function (s) { s.rows.forEach(function (r) { all.push(r); (byK[r.k] = byK[r.k] || []).push(r); }); });
    if (BESIDE[d.form]) took.xm = 1;      // its further values are the box's own
    CARD.forEach(function (C) {
      if (C[0] === "cmp") (secs || []).forEach(function (s) { if (!AS_IS[s.id]) return; s.rows.forEach(function (x) { took[x.k] = 1; }); out.push({ id: s.id, title: s.title, icon: AS_IS[s.id], fold: !!s.fold, says: s.says || "", rows: s.rows }); });
      var rows = C[0] === "part" ? all.filter(function (r) { return !!part(r.k, d); }) : (C[4] || "").split(" ").reduce(function (o, k) { return o.concat((/\.$/.test(k) ? all.filter(function (r) { return r.k.indexOf(k) === 0 && r.k !== "xf.new"; }) : byK[k] || []).filter(function (r) { return !took[r.k]; })); }, []);
      rows.forEach(function (r) { took[r.k] = 1; }); var on = rows.filter(function (r) { return !r.off; }); if (!on.length) return;
      // the switches of a card side by side, where the first of them stands
      var L = [], fl = null; on.forEach(function (r) {
        var q = tiled(r), p = C[0] === "part" ? part(r.k, d) : null; if (p) { if (q === r) { q = {}; Object.keys(r).forEach(function (x) { q[x] = r[x]; }); } q.at = p; }
        if (r.kind !== "switch" || (p && p.i == null)) { L.push(q); return; }      // (a switch of every filter, Stands apart, stands by itself under the one in hand)
        if (!fl) L.push(fl = { k: "flips." + C[0], kind: "flips", label: on.filter(function (x) { return x.kind === "switch"; }).length > 1 ? "Show" : "", tiles: [], rows: [] });
        var g = FLIP[r.k] || [r.label, NONE]; fl.rows.push(r); fl.tiles.push([r.k, g[0], g[1], r.hint || (r.words !== g[0] ? r.words : "")]);
      });
      out.push({ id: C[0], title: C[1], icon: C[2], fold: !!C[3], rows: L });
    });
    return out;
  }
  function says(d, N) {
    var out = [], S = read(d), put = function (t, b) { out.push(b ? [t, 1] : [t]); }, list = function (L, name, sep) { L.forEach(function (e, i) { if (i) put(i === L.length - 1 ? " and " : sep || ", "); put(name(e), true); }); };
    var V = S.vals || [], dim = function (e) { return N.dim(e.k, e); };
    if (d.form === "lines") put("Shows every line"); else if (d.form === "flow") put("Shows what started and stopped"); else { put("Shows "); if (d.form === "scatter" || d.form === "bubble") { put(N.val(V[1]), true); put(" against "); put(N.val(V[0]), true); if (V[2]) { put(", sized by "); put(N.val(V[2]), true); } } else list(V, N.val); }
    if (S.ax && S.ax.length) { put(" for each "); S.ax.forEach(function (e, i) { if (i) put(", then "); put(dim(e), true); }); }
    if (S.sp && S.sp.length) { put(d.form === "table" || d.form === "heat" ? ", across " : ", split by "); list(S.sp, dim); }
    var only = S.filt.filter(function (e) { return some(e.v); }); if (only.length) { put(", only "); list(only, function (e) { return N.only(e.k, e.v); }); }
    put("."); return out;
  }
  return { WAYS: WAYS, boxes: boxes, read: read, move: move, cards: cards, part: part, says: says, IC: IC, forms: Object.keys(F) };
})();
