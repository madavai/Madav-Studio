// The scale of a page in full screen (plan step U15e; the owner's observation 135: "When I click on full screen, why is the content
// becoming very small? ... when projected on a big screen projector, projected on a TV, or projected on a laptop, it should be
// dynamically adjusting"). A pure rule: values in, values out; no page, no screen and no element named. The shell asks it each time
// full screen is laid out (templates/shell/views.js `applyFit`) and enlarges the page (and the bar over it) by the answer; tools/check-fullscale.mjs checks it.
//
//   PORTAL.fullscale.scale({ width, height, natural }) -> { scale, width }
//
// `width`, `height`: the screen's size in the browser's pixels. `natural`: the page's natural width, the width it reads at on a
// laptop (LAPTOP when not given). The page always takes the screen's whole width and is never shrunk to fit its height: a long page
// scrolls. It is enlarged as far as the screen is larger than a laptop's in both directions (a 16:9 screen of `natural` wide), so a
// TV or a projector shows it as a laptop does, only larger; never below 1 (a laptop's size, also on a smaller screen); never above
// CEILING (nothing absurdly large). The answer: `scale` (two decimals) and `width`, the width the page is laid out at before it is
// enlarged (the screen's width divided by the scale, whole pixels).
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var LAPTOP = 1440, SHAPE = 9 / 16, FLOOR = 1, CEILING = 3;
  function num(v, d) { v = +v; return isFinite(v) && v > 0 ? v : d; }
  function scale(o) {
    o = o || {}; var w = num(o.width, LAPTOP), nat = num(o.natural, LAPTOP), h = num(o.height, w * SHAPE);
    var k = Math.min(w / nat, h / (nat * SHAPE));
    k = Math.round(Math.max(FLOOR, Math.min(CEILING, k)) * 100) / 100;
    return { scale: k, width: Math.round(w / k) };
  }
  P.fullscale = { scale: scale, laptop: LAPTOP, floor: FLOOR, ceiling: CEILING };
})();
