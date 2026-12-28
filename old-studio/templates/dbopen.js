// The browser's database opened (PORTAL.dbOpen; step EN11 of section 17, row 26 of the engines' audit, observation 459): the one place
// that opens one, for everything the app keeps there (the data, a watched folder's handle, the settings kept a second time, a page's
// answers, the slides). Each keeps its own database under its own name, as before; a store it lacks is made as it is first opened.
// A copy of the portal carries this part, since Settings and the kept answers run there too.
//
//   PORTAL.dbOpen(name, stores) -> a promise of { d: the database, made: it was made just now }; it fails where the browser has none
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  P.dbOpen = function (name, stores) {
    return new Promise(function (ok, no) {
      try {
        if (!window.indexedDB) { no(new Error("no store")); return; }
        var made = false, q = indexedDB.open(name, 1);
        q.onupgradeneeded = function () { made = true; stores.forEach(function (s) { q.result.createObjectStore(s); }); };
        q.onsuccess = function () { ok({ d: q.result, made: made }); };
        q.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); no(q.error); };
      } catch (e) { no(e); }
    });
  };
})();
