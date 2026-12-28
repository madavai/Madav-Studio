// Written by the build (engine/build/app.py). Lets the installed app open without a network.
// The page comes from the network when there is one, so a new version shows at once; the kept copy is the fallback.
// What is never kept and never answered from the copy (plan step PF0): what the shared store and the assistant answer
// (/api/) and what the sign-in says (/cdn-cgi/): they are a signed-in person's own answers and go to the network alone.
// A kept answer is given only for the very question it answered; the page itself is the one fallback, of a page alone.
var CACHE = "portal-918ca939c75f", FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "js/shell-anywhere.f8dabb9171.js", "js/shell-app.da097504f2.js", "js/shell-assist.37e1064a3b.js", "js/shell-away.5cb5eee9b6.js", "js/shell-barplan.1f33679227.js", "js/shell-blocks.38c28d5f65.js", "js/shell-board.6cae232a19.js", "js/shell-boxes.102e331170.js", "js/shell-brand.ac5d6ef4eb.js", "js/shell-bringin.f0ffaf2bf0.js", "js/shell-callouts.35d0cd6ff9.js", "js/shell-camera.b080c2ca09.js", "js/shell-canvas.3d10503b93.js", "js/shell-chapters.1aa6cf49ff.js", "js/shell-chipf.59c0f44671.js", "js/shell-chooser.256fb7ce2d.js", "js/shell-collect.d8935b6444.js", "js/shell-core.362193921f.js", "js/shell-dashfit.bb6c12b8da.js", "js/shell-dbopen.e36ce92a96.js", "js/shell-deckfile.2dad74b54a.js", "js/shell-deckin.6018e3dc5a.js", "js/shell-decksecs.d79f1e18da.js", "js/shell-dive.a998e8c0ff.js", "js/shell-docicon.35a07b540e.js", "js/shell-drive.79173fb31b.js", "js/shell-editor.5a42ed4e88.js", "js/shell-endless.bc783455f1.js", "js/shell-exact.6868198fdc.js", "js/shell-eyelist.39d6221b9a.js", "js/shell-figart.0df6df3818.js", "js/shell-figs.daba0b55b7.js", "js/shell-filecut.c7c8055d09.js", "js/shell-filelook.e1d9e2e01d.js", "js/shell-fileplay.69efa3d9eb.js", "js/shell-filters.e761107221.js", "js/shell-filterways.1012e4fb04.js", "js/shell-findbar.fd4023e78d.js", "js/shell-forks.04fea45542.js", "js/shell-formulas.b8cb031c2a.js", "js/shell-fullscale.9f27331ec7.js", "js/shell-gallery.724216e0c2.js", "js/shell-glass.d27740e3b3.js", "js/shell-handle.cf3ab79e85.js", "js/shell-help.a4dcb5e6c2.js", "js/shell-history.fb4f14d9d0.js", "js/shell-homeplan.e8abd4c648.js", "js/shell-icons.87c9ea0d52.js", "js/shell-ideabox.f911a2e9cc.js", "js/shell-ideas.e5f2fb796d.js", "js/shell-ingest.342bff4375.js", "js/shell-join.064562669c.js", "js/shell-layouts.96a180f2f1.js", "js/shell-linkcard.aa2f5c506e.js", "js/shell-livecode.2bf34c6ff7.js", "js/shell-living.11067cb072.js", "js/shell-logostill.75be82b978.js", "js/shell-looks.44a3480dd8.js", "js/shell-matter.9e01dce36c.js", "js/shell-menu.349258df2f.js", "js/shell-motion.00825a9c09.js", "js/shell-notice.0866787888.js", "js/shell-panel.2e47d440d1.js", "js/shell-pasteany.86052c8764.js", "js/shell-phrase.5abf16ed12.js", "js/shell-pictures.ec998ff1b3.js", "js/shell-pivot.5e3600fb60.js", "js/shell-present.993348785c.js", "js/shell-presenting.ed9b167c1b.js", "js/shell-recipes.016baa4a5f.js", "js/shell-register.040ba64874.js", "js/shell-remark.58c206b483.js", "js/shell-reorder.fbc590fecd.js", "js/shell-rowfit.7e15eea663.js", "js/shell-said.e55ff8bd46.js", "js/shell-scrolly.185611722b.js", "js/shell-sendto.b97d7346fa.js", "js/shell-shapeart.c4eb79ebb4.js", "js/shell-sketch.09b1c89437.js", "js/shell-sorter.2634ff36b4.js", "js/shell-sources.3e6a234ab4.js", "js/shell-spotlight.7e42eb7b82.js", "js/shell-stack.9c7b116f60.js", "js/shell-stepby.216f19f4cb.js", "js/shell-steptime.4988acf099.js", "js/shell-stickers.07ca2e25cb.js", "js/shell-tcards.b72f3ed51c.js", "js/shell-thennow.2db6ceda4e.js", "js/shell-tidy.ef73b358df.js", "js/shell-tilecopy.c83677c80d.js", "js/shell-timebar.1dba0a525c.js", "js/shell-timeplay.0ecd86248e.js", "js/shell-versions.b3fe7d4c70.js", "js/shell-watch.f5374d7850.js", "js/shell-win.f7c5f6a5bd.js", "js/shell-wired.01c650f7b7.js", "js/shell-words.5405ddf84f.js", "js/shell-working.7d10e7df02.js", "js/shell-workspace.3ff458b4b7.js", "js/view-data.3cf8c96b8a.js", "js/view-home.63ab1c95e2.js", "js/view-lib-kpi.9080dd1702.js", "js/view-sheet.733d69ea84.js", "js/view-slide.989de2b1a9.js"];
function own(url) { return /^\/(api|cdn-cgi)(\/|$)/.test(url.pathname); }
// At sign-out the whole copy goes (step SEC): the sign-in's own address for leaving passes through here first, and the next
// person on this computer finds nothing of the last one's, also with no network
function out(url) { return /^\/cdn-cgi\/access\/logout(\/|$)/.test(url.pathname); }
function clear() { return caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf("portal-") === 0; }).map(function (k) { return caches.delete(k); })); }); }
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
// The page's scripts are files named after their own text (js/<id>.<hash>.js, plan step PF6): such a name never holds anything
// else, so the kept copy is answered at once, with no network; only a file not kept yet is asked for (and kept)
function fixed(url) { return /\/js\/[\w-]+\.[0-9a-f]{10}\.js$/.test(url.pathname) && !url.search; }
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (url.origin === location.origin && out(url)) { e.waitUntil(clear()); return; }
  if (e.request.method !== "GET" || url.origin !== location.origin || own(url)) return;
  var page = e.request.mode === "navigate";
  function net() {
    return fetch(e.request).then(function (r) {
      if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(page ? "./" : e.request, copy); }); }
      return r;
    });
  }
  if (fixed(url)) { e.respondWith(caches.match(e.request).then(function (r) { return r || net(); })); return; }
  // the page is kept under one key, "./" (it was kept twice); a page without a network opens from it, whatever its question
  e.respondWith(net().catch(function () { return (page ? caches.match("./") : caches.match(e.request)).then(function (r) { return r || Response.error(); }); }));
});
