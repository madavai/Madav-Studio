// THE ONE READING OF A PRESENTATION FILE (PORTAL.deckRead): it stands in packages/ground-reading (step 49, src/deckread-presentation-read.ts), in the made script read right before this file. Here it is made,
// once, and handed what it asks: the reader of a theme's cover and closing (templates/brand.js, `core`), the canvas's, a chart's and the movements' rules, and what only a page has: the borders that come after
// the first screen, a moment between two slides, and the making of a picture. What a file means where it says no colour is written here, and the colours of the plain theme a file is given that brings none.
//
// It comes after the shell with templates/deckin.js and runs in Node too (tools/check-opendeck.mjs). Not part of a downloaded file.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, PORTAL = G.PORTAL = G.PORTAL || {}, B = PORTAL.brand, C = PORTAL.canvas;
  if (!B || !B.core || !C) return;
  PORTAL.deckRead = PORTAL.cutDeckreadSentencesLeftOut.presentationRead({
    core: B.core, unzip: function () { return B.unzip; }, anim: function (xml) { return B.anim(xml); }, LEFT: PORTAL.cutDeckreadSentencesLeftOut.LEFT_OUT,
    web: function () { return C.web; }, wordsBox: function (shape) { return C.wordsBox(shape); }, patterns: function () { return C.PATTERNS; },
    plan: function (chart) { return PORTAL.deckCharts.plan(chart); }, why: function (chart) { return PORTAL.deckCharts.why(chart); }, lay: function (slide, laid) { PORTAL.deckAppears.lay(slide, laid); },
    due: function () { return PORTAL.late && PORTAL.late.due("bo-data"); }, lands: function () { return PORTAL.late.of("bo-data"); }, pause: function () { return new Promise(function (ok) { setTimeout(ok, 0); }); },
    picture: function (bytes, type) { return PORTAL.pictures.fit(new Blob([bytes], { type: type }), "deck"); },
    BLACK: "#000000", WHITE: "#FFFFFF", PLAIN: "FFFFFF", ACCENT: "3F6C8F",
    THEME: [["dk1", "20262D"], ["lt1", "FFFFFF"], ["dk2", "3B4753"], ["lt2", "F1F4F6"], ["accent1", "3F6C8F"], ["accent2", "C27A45"], ["accent3", "5F8A62"], ["accent4", "A98A3D"], ["accent5", "77619A"], ["accent6", "4C939B"], ["hlink", "2B6CA8"], ["folHlink", "6B5B8C"]]
  });
})();
