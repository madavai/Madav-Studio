// The browser's database opened: the one place that opens one, for everything the app keeps there (the data, a watched folder's handle, the settings kept a second time, a page's answers, the slides).
// Each keeps its own database under its own name; a store it lacks is made as it is first opened. The browser's database is handed in as a question and asked inside the one `try` that catches what a
// browser says that refuses it. A database another tab holds back (`blocked`) is waited for, as long as it takes: nothing is said of it here.
//   dbOpen(name, stores) -> a promise of { d: the database, made: it was made just now }; it fails where the browser has none
export interface DatabaseAsk {
  there(): unknown;                                                  // the browser's database, or nothing where it has none; a browser may refuse the very question
  open(name: string, version: number): IDBOpenDBRequest;             // opens one by its name
}
export interface OpenedDatabase { d: IDBDatabase; made: boolean }

export function databaseOpener(ask: DatabaseAsk) {
  return function (name: string, stores: string[]): Promise<OpenedDatabase> {
    return new Promise(function (ok, no) {
      try {
        if (!ask.there()) { no(new Error("no store")); return; }
        var made = false, q = ask.open(name, 1);
        q.onupgradeneeded = function () { made = true; stores.forEach(function (s) { q.result.createObjectStore(s); }); };
        q.onsuccess = function () { ok({ d: q.result, made: made }); };
        q.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); no(q.error); };
      } catch (e) { no(e); }
    });
  };
}
