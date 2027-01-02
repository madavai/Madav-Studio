/*app<*/
// How a dashboard was left, so that it comes back so (PORTAL.leftAs; step FL3, the point B34; decisions 10168 to 10170): packages/ground-keeping/src/leftas-how-dashboard-left.ts, made here as a piece of
// keeping-app-alone.js and reached through the bridge. Here the two stores are handed to it, and the rule of a link to a view (viewlink.js). In a downloaded file nothing is kept, so none of it goes along.
(function () {
  "use strict";
  var PORTAL = window.PORTAL = window.PORTAL || {};
  if (document.documentElement.hasAttribute("data-file")) return;
  // a person's own presses and keys in this tab, counted: a tab drawn anew because another one brought a newer file in was left by nobody, and takes no other's place in the browser's store
  var HAND = 0; ["pointerdown", "keydown", "drop"].forEach(function (k) { window.addEventListener(k, function () { HAND++; }, true); });
  PORTAL.leftAs = PORTAL.cutKeepingAppAlone.leftAsKept({ tab: function () { return sessionStorage; }, own: function () { return localStorage; }, link: function () { return PORTAL.viewlink; }, hand: function () { return HAND; } });
})();
/*>app*/
