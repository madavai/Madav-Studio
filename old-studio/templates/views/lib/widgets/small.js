/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: smallChart
uses on PORTAL dlook.js: dlook
*/
// The chart engine's small chart (PORTAL.smallChart; step EN11 of section 17, row 22 of the engines' audit, observation 459: "The bars are
// the chart engine's small chart and wear the dashboard's own colour and theme"): a few figures already in hand drawn with the marks the
// engine draws, for a place that holds no chart of its own (a home tile's small bars: which bars show and their figures are the place's).
// The engine's own charts draw these marks here too (forms.js), so there is one drawing of a bar and of a column.
//
//   row(o)            one bar of a ranked list: { tag, cls, name, title?, share (0 to 100) or track (its own), val, pct? }
//   mark(top, tip)    a column's mark and the figure over it, `top` its height in percent of the plot (none: no figure) -> [nodes]
//   bars(list, o)     a short ranked list: [[name, figure]]; o: { fmt(v), lab (the names' width), on (PORTAL.kpiHost.card's `on`) }
//   columns(list, o)  columns side by side: [[name, figure]]; o: { fmt, on, height, ends (only the first and the last name), last (the last figure alone) }
//   parts(list, o)    one bar in parts: [[name, figure]] (two at most have a colour of the house); o: { on, fmt }
//   wear(k)           what a dashboard wears of the theme of this key (PORTAL.dlook.of): the engine's grid and a home tile ask it alike
//   dress(node, k)    the holder of a dashboard's charts takes it (`k` "": the house theme again)
PORTAL.smallChart = (function () {
  function h(tag, a, kids) {
    var n = document.createElement(tag); Object.keys(a || {}).forEach(function (x) { if (a[x] == null) return; if (x === "cls") n.className = a[x]; else if (x === "text") n.textContent = a[x]; else n.setAttribute(x, a[x]); });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(c); }); return n;
  }
  function most(list) { return Math.max.apply(null, list.map(function (x) { return x[1]; }).concat([0])) || 1; }
  function row(o) {
    return h(o.tag || "div", { cls: "rk" + (o.cls || ""), type: o.tag === "button" ? "button" : null }, [h("span", { cls: "lab", text: o.name, title: o.title }),
      o.track || h("span", { cls: "track" }, [h("i", { style: "width:" + o.share + "%" })]), h("span", { cls: "val", text: o.val }), o.pct == null ? null : h("span", { cls: "pct", text: o.pct })]);
  }
  function mark(top, tip, key) {
    return [tip == null ? null : h("span", { cls: "v" + (key ? " v-key" : ""), style: "bottom:calc(" + top + "% + 2px)", text: tip }), top > 0 ? h("div", { cls: "sg top", style: "--c:var(--acc);bottom:0%;height:" + Math.max(0.6, top) + "%" }) : null];
  }
  function bars(list, o) {
    var top = most(list);
    return h("div", { cls: "list sm-ch sm-bars", style: o.lab ? "--lab:" + o.lab : null }, list.map(function (x) {
      var r = row({ name: x[0], title: x[0], share: Math.max(0, x[1] / top * 100), val: o.fmt(x[1]) }); o.on(r, x[0], [o.fmt(x[1])]); return r;
    }));
  }
  function columns(list, o) {
    var top = most(list), end = list.length - 1;
    return h("div", { cls: "sm-ch" }, [h("div", { cls: "cols full wg-cols2", style: "--h:" + (o.height || 72) + "px" }, list.map(function (x, i) {
      var c = h("div", { cls: "col abs" }, mark(Math.max(0, x[1]) / top * 84, o.last && i < end ? null : o.fmt(x[1]))); o.on(c, x[2] || x[0], [o.fmt(x[1])]); return c;
    })), h("div", { cls: "axis" }, list.map(function (x, i) { return h("span", { text: o.ends && i && i < end ? "" : x[0] }); }))]);
  }
  function parts(list, o) {
    var SK = PORTAL.stack.parts(list.map(function (x) { return x[1]; })), INK = ["var(--acc)", "var(--s2)"];
    var t = h("div", { cls: "rk sm-one" }, [h("span", { cls: "track stack" }, SK.total > 0 ? [h("span", { cls: "sgs", style: "width:100%" }, SK.parts.map(function (p) { return h("i", { style: "--c:" + INK[p.i] + ";width:" + p.top + "%;z-index:" + p.z }); }))] : [])]);
    o.on(t, list.map(function (x) { return x[0]; }).join(", "), list.map(function (x) { return [x[0], " ", o.fmt(x[1])]; }));
    return h("div", { cls: "sm-ch" }, [t, h("div", { cls: "legend" }, list.map(function (x, i) { return h("span", {}, [h("i", { style: "--c:" + INK[i] }), document.createTextNode(x[0] + " " + o.fmt(x[1]))]); }))]);
  }
  // the design theme a dashboard wears (plan step U8): a theme removed since, or one a downloaded file does not carry, is the house theme;
  // its sections Dashboards and Data follow its Basics or set their own (step DT3): the shell hands the theme's values to PORTAL.dlook.wear
  function wearOf(k) {
    k = PORTAL.dlook.clean(k); var SL = PORTAL.shell && PORTAL.shell.slides; if (!k || !SL || !SL.wear || (SL.has && !SL.has(k))) return null;
    try { if (SL.dwear) return SL.dwear(k); var w = SL.wear({ theme: k }); return w && w.colours ? { colours: w.colours, look: w.doc && w.doc.look || {} } : null; } catch (e) { return null; }
  }
  function wear(k) { return PORTAL.dlook.of(wearOf(k), { fonts: (PORTAL.theme || {}).fonts, th: PORTAL.theme }); }
  function dress(node, k) {
    if (!node) return; var L = wear(k), vs = PORTAL.dlook.vars(L);
    (node._dlv || []).forEach(function (d) { node.style.removeProperty(d[0]); });
    vs.forEach(function (d) { node.style.setProperty(d[0], d[1]); }); node._dlv = vs;
    node.classList.toggle("wg-worn", !!L.worn); node.classList.toggle("wg-tnb", !!L.worn && L.tile.border === 0); node.classList.toggle("wg-tns", !!L.worn && L.tile.shadow === 0);
    if (L.worn) node.setAttribute("data-worn", k); else node.removeAttribute("data-worn");
  }
  // a data source's page and its sheet (step TE2c, the owner's D-25: "keep it as of today with the tinted option"): of the default theme they take the heading's tint alone (its section
  // Data, Header: Tinted or Plain), as a dashboard's table reads it (`--dt-head`); their own look stays the app's
  function heading(node) {
    var SL = PORTAL.shell && PORTAL.shell.slides, v = PORTAL.dlook.vars(wear(SL && SL.def ? SL.def() : "")).filter(function (d) { return d[0] === "--dt-head"; })[0];
    if (v) node.style.setProperty(v[0], v[1]); else node.style.removeProperty("--dt-head");
  }
  return { heading: heading, row: row, mark: mark, bars: bars, columns: columns, parts: parts, wear: wear, dress: dress };
})();
