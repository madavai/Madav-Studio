// A file's dashboard downloaded keeps its what-if sliders (step FD3; the owner's observations 114 and 150: "a file's dashboard downloaded
// as HTML carries ... the chosen sliders"). Values in, values out: no page, no screen named. Asked by a downloaded file's viewer
// (viewer.js), which carries this part, and by the living block with a lever (blocks.js); checked alone, in Node, by tools/check-fileplay.mjs.
//
//   PORTAL.fileplay.what(levers, at) -> { f, said: [[name, percent]] }
//     The what-if's figure: each slider's percent (−50 to 50, a whole number) at its lever, `f` the product of (1 + percent / 100), as
//     the app counts it; `said` the sliders moved, in order.
(function () {
  var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : (globalThis.PORTAL = globalThis.PORTAL || {}));
  function what(levers, at) {
    var f = 1, said = []; (levers || []).forEach(function (L, i) { var x = Math.max(-50, Math.min(50, Math.round(+(at || [])[i] || 0))); if (x) { f *= 1 + x / 100; said.push([L && L[1] != null ? String(L[1]) : "", x]); } });
    return { f: f, said: said };
  }
  P.fileplay = { what: what };
})();
