// A page's answers kept between visits: the sums of a named list (its data's fingerprint and the filters that made it), kept in this browser's database, one record a block of lines, under the name of
// its lines: a new file or a new version of the app is a new name and the record is replaced. Read once when the block is first read; until then an answer is worked out as before. At most 300 answers a
// block, the first made (the pages' opening ones), each a copy; never shared, never sent anywhere, values only. Nothing on the screen changes but the time.
// It remembers what it read and what waits to be written, so a page makes one and keeps it. It reads the database as it is made.

export interface AnswersAsk {
  open(name: string, stores: string[]): Promise<{ d: IDBDatabase }>; // opens this browser's database; where there is none it fails
  later(run: () => void, ms: number): unknown;                       // runs it after a while, and gives what stands for that
  text(id: string): string | null;                                   // the text of one of the page's scripts, or its address where it is a file of its own; null: there is none
  named(): boolean; name(list: unknown[], root: string): void;       // the ledger that names a list of lines: whether it is there, and the name given
  pages(): { id: string }[];                                         // the pages from files this browser has; stops with an error where they cannot be asked
}
type Loose = any;
interface Block { root: string; map: Map<string, Loose>; ready: boolean }
interface Reading { rem: string }                                    // what is kept of a page beside its answers

// a text's fingerprint: two 32-bit mixes of every character (cyrb53) and its length; the same text always gives the same fingerprint
export function printOf(t: string): string {
  var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, c;
  for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + "-" + t.length.toString(36);
}

export function answersKept(ask: AnswersAsk) {
  var CODEP: string | null = null;
  // the engine's code: its script and the rule it adds by; a script at a web address is a file of its own whose name carries its content's fingerprint, so its address stands for its text
  function codePrint(): string {
    if (CODEP == null) { var t = ""; ["view-lib-kpi", "shell-exact"].forEach(function (id) { var e = ask.text(id); if (e != null) t += e + "\u0001"; }); CODEP = t ? printOf(t) : "0"; }
    return CODEP;
  }
  var DBN = "portal.answers", ST = "a", recs: Record<string, Block> = {}, dirty: Record<string, number> = {}, timer: unknown = null, MOST = 300;
  function db(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<Loose> {
    return ask.open(DBN, [ST]).then(function (o) {
      var d = o.d;
      return new Promise(function (ok, no) { var t = d.transaction(ST, mode), r = fn(t.objectStore(ST)); t.oncomplete = function () { d.close(); ok(r && r.result); }; t.onerror = t.onabort = function () { d.close(); no(t.error); }; }).then(null, function (e) { try { d.close(); } catch (x) {} throw e; });
    });
  }
  function big(v: Loose): boolean { var n = 0; if (v && typeof v === "object") ["v1", "v2", "cell"].forEach(function (k) { if (v[k] && typeof v[k] === "object") n += Object.keys(v[k]).length; }); return n > 6000; }      // a sum of thousands of cells is made again, not kept
  function rootOf(name: string): string { var i = name.indexOf("|"); return i < 0 ? name : name.slice(0, i); }
  function recOf(name: string): Block | null { var root = rootOf(name); for (var id in recs) if (recs[id].root === root) return recs[id]; return null; }
  function save(): void {
    timer = null; Object.keys(dirty).forEach(function (id) {
      var r = recs[id]; delete dirty[id]; if (!r) return;
      var o: Record<string, Loose> = {}; r.map.forEach(function (v, k) { o[k] = v; });
      db("readwrite", function (s) { return s.put({ root: r.root, a: o }, id); }).then(null, function () {});
    });
  }
  var K = {
    load: function (id: string, root: string): void {
      var r: Block = recs[id] = { root: root, map: new Map(), ready: false };
      db("readonly", function (s) { return s.get(id); }).then(function (got) {
        if (recs[id] !== r) return;
        if (got && got.root === root && got.a && typeof got.a === "object") Object.keys(got.a).forEach(function (k) { if (!r.map.has(k)) r.map.set(k, got.a[k]); });
        r.ready = true;
      }, function () { r.ready = true; });
    },
    get: function (name: string, sig: string): Loose { var r = recOf(name); if (!r || !r.ready) return undefined; var v = r.map.get(name + "\u0002" + sig); return v === undefined ? undefined : v; },
    put: function (name: string, sig: string, v: Loose): void {
      var r = recOf(name); if (!r || r.map.size >= MOST || big(v)) return;
      var k = name + "\u0002" + sig; if (r.map.has(k)) return; r.map.set(k, v);
      for (var id in recs) if (recs[id] === r) dirty[id] = 1;
      if (!timer) timer = ask.later(save, 1500);
    },
    // for the check alone: whether the block's kept answers have been read, and how many it holds
    state: function (id: string): { ready: boolean; n: number } | null { var r = recs[id]; return r ? { ready: r.ready, n: r.map.size } : null; },
    // ---- a file's lines named: a dashboard made from a file reads no block of the page whose text could be printed, so who makes its lines says what they were made of (`made`: the mark the store gave
    // the writing of its rows and a print of its columns and names), and its answers are kept by the rule above: one record under `id`, the name of its lines in it, replaced when the name is another
    // (a newer file, a row changed, a column added, a new version of the app). `list`: its list of every line, named; without one the record is only read ahead, while the rows themselves are still
    // being read. -> the name, or "" where there is none
    lines: function (id: string, made: string, list?: unknown): string {
      if (!/^[\w-]{1,60}$/.test(String(id)) || !/^[\w.-]{1,200}$/.test(String(made)) || !ask.named()) return "";
      var root = id + ":" + made + ":" + codePrint();
      if (Array.isArray(list)) ask.name(list, root);
      if (!recs[id] || recs[id].root !== root) K.load(id, root);
      if (!swept) { swept = true; ask.later(sweep, 8000); }
      return root;
    }
  } as {
    load(id: string, root: string): void; get(name: string, sig: string): Loose; put(name: string, sig: string, v: Loose): void; state(id: string): { ready: boolean; n: number } | null;
    lines(id: string, made: string, list?: unknown): string; reading(view: string): Reading | null; read(view: string, rec: unknown): void; readState(): { ready: boolean; n: number };
  };
  // the record of a page from a file that is no longer among this browser's pages is let go, once a visit (a removed page's would stay for good)
  var swept = false;
  function sweep(): void {
    var live: Record<string, number> = {}; try { ask.pages().forEach(function (p) { live["page-" + p.id] = 1; }); } catch (e) { return; }
    db("readwrite", function (s) { var q = s.getAllKeys(); q.onsuccess = function () { (q.result || []).forEach(function (k: Loose) { if (k !== RDK && !live[k] && !recs[k]) s["delete"](k); }); }; return q; }).then(null, function () {});
  }
  // ---- what is kept of a page between visits beside its answers: the key its story's steps were found to stand under. One record for every page, in the same database, read once as the app starts.
  // Values only, cleaned by ONE rule (`rdOne`) as they are read and as they are kept; never shared, never sent anywhere, not part of a backup. What else an older record holds is not read and goes at the
  // next save.
  var RDK = "last-readings", RD: { p: Record<string, Reading>; ready: boolean; dirty: boolean; t: unknown } = { p: {}, ready: false, dirty: false, t: null }, RDMOST = 200;
  function rdOne(o: Loose): Reading | null {
    if (!o || typeof o !== "object") return null;
    var rem = typeof o.rem === "string" && /^[\w-]{1,60}$/.test(o.rem) ? o.rem : "";
    return rem ? { rem: rem } : null;
  }
  function rdSave(): void { RD.t = null; if (!RD.dirty) return; RD.dirty = false; var p = RD.p; db("readwrite", function (s) { return s.put({ p: p }, RDK); }).then(null, function () {}); }
  db("readonly", function (s) { return s.get(RDK); }).then(function (got) {
    var p = got && got.p && typeof got.p === "object" ? got.p : {};
    Object.keys(p).slice(-RDMOST).forEach(function (k) { var c = /^[\w-]{1,60}$/.test(k) ? rdOne(p[k]) : null; if (c && !RD.p[k]) RD.p[k] = c; });
    RD.ready = true; if (RD.dirty && !RD.t) RD.t = ask.later(rdSave, 1500);
  }, function () { RD.ready = true; });
  K.reading = function (view) { return RD.p[view] || null; };
  K.read = function (view, rec) {
    if (!/^[\w-]{1,60}$/.test(String(view))) return;
    var c = rdOne(rec), was = RD.p[view] || null; if (JSON.stringify(c) === JSON.stringify(was)) return;
    delete RD.p[view]; if (c) RD.p[view] = c;      // written last, kept longest
    var ks = Object.keys(RD.p); if (ks.length > RDMOST) ks.slice(0, ks.length - RDMOST).forEach(function (k) { delete RD.p[k]; });
    RD.dirty = true; if (RD.ready && !RD.t) RD.t = ask.later(rdSave, 1500);
  };
  K.readState = function () { return { ready: RD.ready, n: Object.keys(RD.p).length }; };      // for the check alone
  return K;
}
