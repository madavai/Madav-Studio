// A person's slides as this browser's database keeps them, as far as it is rules: each slide a text with its pictures by key, each picture once. What a text says is read by the canvas's own cleaner, which is
// handed in. Nothing here opens the database or writes into it, and nothing knows when a slide is kept: the old lines do, in their order.
type Loose = any;
export interface SlidesDoc { v: number; slides: Record<string, Loose> }
export interface SlidesHeld { slides: Record<string, Loose>; pics: Record<string, Loose> }      // all that the database holds: each slide's text by its id, each picture by its key
export interface SlidesKnown { stored: Record<string, string>; pics: Record<string, number>; sure: Record<string, string> }      // what a page takes the database to hold: the texts, the keys of the pictures, and the texts it was last known to hold
export interface SlidesAsk {
  clean(doc: Loose): SlidesDoc | null | undefined;                   // the canvas's own cleaner of a whole presentation; nothing while it is not there
}

export function slidesKept(ask: SlidesAsk) {
  // (the sign before "pic:" nobody types: made from its number, for the builder would write it bare into the page, and where one was lost on the way no picture would be found again)
  var PIC = String.fromCharCode(1) + "pic:", keys = typeof Map === "function" ? new Map<string, string>() : null;
  function parse(raw: Loose): SlidesDoc { var d: Loose = null; try { d = typeof raw === "string" ? JSON.parse(raw || "null") : raw; } catch (e) {} return ask.clean(d) || { v: 1, slides: {} }; }
  // a picture's key is its content: two hashes of its characters and its length; worked out once a visit (the map from a picture to its key)
  function picKey(v: string): string {
    var k = keys ? keys.get(v) : null; if (k) return k;
    var a = 0x811c9dc5, b = 0x9747b28c ^ v.length, i, c;
    for (i = 0; i < v.length; i++) { c = v.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b ^ c, 0x5bd1e995); b ^= b >>> 15; }
    k = "p" + (a >>> 0).toString(36) + (b >>> 0).toString(36) + "x" + v.length.toString(36);
    if (keys) keys.set(v, k);
    return k;
  }
  function isPic(v: unknown): v is string { return typeof v === "string" && v.length >= 256 && v.charCodeAt(0) === 100 && v.slice(0, 5) === "data:"; }
  // a slide from its text as the database keeps it: its pictures by key, put back from `pics` (one missing reads empty)
  function back(t: string, pics: Record<string, Loose>): Loose { return JSON.parse(t, function (k, v) { return typeof v === "string" && v.indexOf(PIC) === 0 ? (pics[v.slice(PIC.length)] || "") : v; }); }
  // everything an open database holds (null: it could not be read)
  function all(db: IDBDatabase): Promise<SlidesHeld | null> {
    return new Promise(function (ok) {
      var out: SlidesHeld = { slides: {}, pics: {} }, tx: IDBTransaction;
      try {
        tx = db.transaction(["slides", "pics"], "readonly");
        ([["slides", out.slides], ["pics", out.pics]] as [string, Record<string, Loose>][]).forEach(function (p) {
          var st = tx.objectStore(p[0]), ks = st.getAllKeys(), vs = st.getAll();
          vs.onsuccess = function () { var K = ks.result || [], V = vs.result || []; for (var i = 0; i < K.length; i++) p[1][K[i] as string] = V[i]; };
        });
      } catch (e) { ok(null); return; }
      tx.oncomplete = function () { ok(out); };
      tx.onerror = tx.onabort = function () { ok(null); };
    });
  }
  // the presentation from what the database holds, the journal of a page that closed before its save was committed laid over it. What the database is taken to hold is written into `known`, never what the journal says
  function from(held: SlidesHeld, journal: string | null, known: SlidesKnown): SlidesDoc {
    var slides: Record<string, Loose> = {}, pics = held.pics, J: Loose = null;
    Object.keys(pics).forEach(function (k) { known.pics[k] = 1; if (keys && typeof pics[k] === "string") keys.set(pics[k], k); });
    Object.keys(held.slides).forEach(function (id) { var t = held.slides[id]; if (typeof t !== "string") return; try { slides[id] = back(t, pics); known.stored[id] = known.sure[id] = t; } catch (e) {} });
    try { J = journal ? JSON.parse(journal) : null; } catch (e) { J = null; }
    if (J && J.s && typeof J.s === "object") {
      var jp = J.p && typeof J.p === "object" ? J.p : {}, both: Record<string, Loose> = {};
      Object.keys(pics).forEach(function (k) { both[k] = pics[k]; }); Object.keys(jp).forEach(function (k) { if (typeof jp[k] === "string") both[k] = jp[k]; });
      Object.keys(J.s).forEach(function (id) { var t = J.s[id]; if (t == null) delete slides[id]; else if (typeof t === "string") { try { slides[id] = back(t, both); } catch (e) {} } });
    }
    return parse({ v: 1, slides: slides });
  }
  // the pictures no slide's text names any more
  function unused(stored: Record<string, string>, pics: Record<string, number>): string[] {
    var used: Record<string, number> = {}, gone: string[] = [];
    Object.keys(stored).forEach(function (id) { var m, re = /\\u0001pic:([a-z0-9]+)/g; while ((m = re.exec(stored[id]))) used[m[1]] = 1; });
    Object.keys(pics).forEach(function (k) { if (!used[k]) gone.push(k); });
    return gone;
  }
  return { PIC: PIC, parse: parse, picKey: picKey, isPic: isPic, back: back, all: all, from: from, unused: unused };
}
