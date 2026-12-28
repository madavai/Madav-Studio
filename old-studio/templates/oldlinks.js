// The words "Open <dashboard>" given back to slides that lost them (PORTAL.oldLinks; step HF10, point F559): a slide made before the canvas was carried into it as
// the app opened, before the dashboards had their addresses, so a figure or a text that leads to one was kept without the line that says so, for good. The link
// itself stayed: from it the words come back, once a slide. Values in, values out: nothing here reads or keeps anything itself. It is needed once in a browser's
// life, so it stands after the shell (templates/shell.html, `shell-deckin`) and the shell asks for it only for a slide not yet looked at (`slSaid`, shell/slides.js).
//
//   PORTAL.oldLinks.said(objs, name, main?) -> how many texts of a slide got their words back, in place, as the carry gives them (canvas/files.js, `slObjs`): the page's
//       name on a link with no words of its own, else "Open <page>" under its words. Only a text as a carry leaves one: it leads to a dashboard, its words are
//       fitted to its box, no such line in it, and no mark of a layout of today (`pad` 0, `l0`); with `main` (the theme's place for content) only one that still
//       stands on the twelve columns a carry laid out; never the heading over a table or a picture, which never said it. `name(key)`: a page's name, "" where it is not here
//   PORTAL.oldLinks.back(ids, slides, name, main) -> { id: its canvas anew } of those slides that got words back. Which are asked is the shell's to say: only one made until
//       11 December 2026, the last day slides were kept the old way, or one the trail says was carried since, and never one the trail says was changed since: a link
//       made by hand cannot be told from a lost one there. `main(id)`: where to look for the columns, null where the trail still holds the carry itself
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  // on the twelve columns of `m`, 0.12 inches between them, as the carry laid them (canvas/files.js, `slRows`)
  function grid(q, m) { var c = (m.w - 1.32) / 12, n = (q.w + 0.12) / (c + 0.12), at = (q.x - m.x) / (c + 0.12), near = function (v) { return Math.abs(v - Math.round(v)) * c < 0.02; }; return near(n) && near(at) && n > 2.5 && at > -0.5; }
  function said(list, name, main) {
    var n = 0; list = Array.isArray(list) ? list : [];
    list.forEach(function (q) {
      if (!q || q.k !== "text" || typeof q.to !== "string" || !/^page-/.test(q.to) || q.on || (q.f || {}).fit !== "shrink" || q.f.pad === 0 || q.l0 || (main && !grid(q, main)) || !Array.isArray(q.paras) || !q.paras.length || q.paras.some(function (p) { return p.r === "go"; })) return;
      function beside(ks) { return list.some(function (x) { return x && x !== q && ks.indexOf(x.k) >= 0 && x.to === q.to && x.x === q.x && x.w === q.w; }); }
      if (q.paras.length === 1 && q.paras[0].r === "h" && beside(["table", "pic"])) return;
      var nm = String(name(q.to) || "").replace(/\s+/g, " ").trim().slice(0, 80); if (!nm) return; n++;
      if (q.paras.every(function (p) { return p.r === "by"; }) && !beside(["pic"])) q.paras.unshift({ t: nm, r: "go" }); else q.paras.push({ t: "Open " + nm, r: "go" });
    });
    return n;
  }
  function back(ids, slides, name, main) {
    var out = {};
    ids.forEach(function (id) { var c = slides[id], one = c && c.objs ? JSON.parse(JSON.stringify(c)) : null; if (one && said(one.objs, name, main(id))) out[id] = one; });
    return out;
  }
  P.oldLinks = { said: said, back: back };
})();
