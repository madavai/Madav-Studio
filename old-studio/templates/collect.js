// Collect while reading (PORTAL.collect; step OL-SD of docs/plan-editor.md, section 17; the owner's observation 286, chosen idea 2: "a
// Collect pin on every tile, a floating basket that follows the reader"): where the basket is put together for the page. What a piece is
// and how a basket is cleaned has moved (`packages/ground-values/src/collect-piece-cleaned.ts`, which says too what each name gives), and so
// has where it is kept (`packages/ground-keeping/src/collect-read-kept.ts`). The engine's tile (`lib/widgets/heads.js`: a row of its three
// dots), a slide's chart (`editor/pane.js`) and the shell's basket (`shell/basket.js`) ask them.
//   read() -> the basket of this browser;  keep(b) (tells `portal:basket`);  count(), holds(piece): the same, asked cheaply at every drawing
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  // what a piece is and how a basket is cleaned: packages/ground-values, collect-piece-cleaned.ts, made once and reached through the bridge
  var B = P.cutCollectPieceCleaned.basketPieces(), clean = B.clean;
  // what is kept, read once and held until it changes: packages/ground-keeping, collect-read-kept.ts. The browser's small store is asked for each time, and the page is told here
  var KEPT = P.cutKeepingAppAlone.basketKept({ small: function () { return localStorage; }, clean: clean, one: B.one, sig: B.sig, told: function () { document.dispatchEvent(new CustomEvent("portal:basket")); } });
  P.collect = { KEY: KEPT.KEY, MAX: B.MAX, clean: clean, count: KEPT.count, holds: KEPT.holds, has: B.has, add: B.add, drop: B.drop, empty: B.empty, keeping: B.keeping, pages: B.pages, says: B.says, tile: B.tile, read: KEPT.read, keep: KEPT.keep };
})();
