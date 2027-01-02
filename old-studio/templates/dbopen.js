// The browser's database opened (PORTAL.dbOpen; step EN11 of section 17, row 26 of the engines' audit, observation 459): the one place that opens one, for everything the app keeps there.
// The rule stands in packages/ground-keeping/src/dbopen-browser-database-opened.ts and is made here as dbopen-browser-database-opened.js, which stands right before this; the browser's database is handed to it.
// A copy of the portal carries both, since Settings and the kept answers run there too.
//
//   PORTAL.dbOpen(name, stores) -> a promise of { d: the database, made: it was made just now }; it fails where the browser has none
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  P.dbOpen = P.cutDbopenBrowserDatabaseOpened.databaseOpener({ there: function () { return window.indexedDB; }, open: function (name, version) { return indexedDB.open(name, version); } });
})();
