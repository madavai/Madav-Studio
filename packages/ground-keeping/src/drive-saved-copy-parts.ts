// A saved copy of a person's work in a drive of their own: the work cut into a main file and its parts and put together again, what is uploaded and when, a newer copy of another device, and the
// words that say how it stands. The copy is exactly the work's own form, never a second one. The names of the parts and the sign of a text are kept in people's drives: they never change.
//   split(work)          the main file (every setting, every dashboard) with each data set and each file of a theme as a part beside it, named by its key, its text's sign kept
//   join(main, bodies)   the work again, or null when a part is missing: nothing is put in place half
//   plan(split, sent)    what is uploaded: the main file each time, a part only when its sign differs from the one last sent; parts no longer there go
//   due(…)               how long until the next save, or -1: a few seconds after the last change, at most five minutes after the first unsaved one, a minute after one that failed
//   newer(…)             never written over silently: "save" when the drive holds nothing newer than this browser last saw or saved, "ask" when another device saved a newer copy
//   way(bytes)           how a file is sent: in one request up to 4 MB (room under the drive's 5 MB for the request's own lines), else in several
// No clock of its own: the time is handed in, and so is how a day stands in the reader's own time.

type Loose = Record<string, any>;
export interface Part { name: string; hash: string; body: string }
export interface Split { main: Loose; parts: Part[] }
export interface Answer { act: string; title: string; line: string; acts: string[] }
export interface LocalDay { year: number; month: number; date: number; hour: number; minute: number }      // `month` counts from 0
export interface SavedCopyAsk {
  text(v: unknown, most: number): string;                            // a name made safe, at most so many letters
  given(when: unknown): unknown;                                     // a day of the page as its milliseconds; anything else as it is
  read(written: any): number;                                        // a written time in milliseconds, or no number
  day(t: any): LocalDay;                                             // how a time stands in the reader's own time
}

export function savedCopy(ask: SavedCopyAsk) {
  var ONE = 4 * 1024 * 1024, QUIET = 3000, SAFETY = 300000, RETRY = 60000, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function hash(v: unknown): string { var t = String(v); var h = 0x811c9dc5; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8) + "-" + t.length.toString(36); }
  function partName(g: string, k: string): string { return (g === "files" ? "file-" : "data-") + String(k).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) + "-" + hash(g + ":" + k).slice(0, 8) + ".json"; }
  var GROUPS = ["datasets", "files"];
  function split(w: any): Split | null {
    if (!w || typeof w !== "object" || Array.isArray(w)) return null;
    var main: Loose = {}, parts: Part[] = [];
    Object.keys(w).forEach(function (k) { main[k] = w[k]; });
    GROUPS.forEach(function (g) {
      var src = w[g] && typeof w[g] === "object" && !Array.isArray(w[g]) ? w[g] : {}, refs: Loose = {};
      Object.keys(src).forEach(function (k) { var body = JSON.stringify(src[k]); if (body === undefined) return; var name = partName(g, k), h = hash(body); refs[k] = { part: name, hash: h }; parts.push({ name: name, hash: h, body: body }); });
      main[g] = refs;
    });
    return { main: main, parts: parts };
  }
  function join(main: any, bodies: any): Loose | null {
    if (!main || typeof main !== "object" || Array.isArray(main)) return null;
    bodies = bodies && typeof bodies === "object" ? bodies : {};
    var w: Loose = {}, whole = true;
    Object.keys(main).forEach(function (k) { w[k] = main[k]; });
    GROUPS.forEach(function (g) {
      var refs = main[g] && typeof main[g] === "object" && !Array.isArray(main[g]) ? main[g] : {}, out: Loose = {};
      Object.keys(refs).forEach(function (k) {
        var r = refs[k], t = r && typeof r.part === "string" ? bodies[r.part] : undefined;
        if (typeof t !== "string") { whole = false; return; }
        try { out[k] = JSON.parse(t); } catch (e) { whole = false; }
      });
      w[g] = out;
    });
    return whole ? w : null;
  }
  function plan(sp: Split | null, sent: any): { put: string[]; gone: string[]; hashes: Record<string, string> } {
    sent = sent && typeof sent === "object" ? sent : {};
    var have: Record<string, number> = {}, put = ["main"], hashes: Record<string, string> = {};
    (sp && sp.parts || []).forEach(function (p: Part) { have[p.name] = 1; hashes[p.name] = p.hash; if (sent[p.name] !== p.hash) put.push(p.name); });
    return { put: put, gone: Object.keys(sent).filter(function (n) { return n !== "main" && !have[n]; }).sort(), hashes: hashes };
  }
  function due(o: any): number {
    o = o || {}; var now = +o.now || 0, first = +o.first || 0, last = +o.last || first;
    if (!first) return -1;
    var at = Math.min(last + QUIET, first + SAFETY);
    if (o.failed) at = Math.max(at, +o.failed + RETRY);
    return Math.max(0, at - now);
  }
  function way(bytes: unknown): string { var n = +(bytes as number); return isFinite(n) && n >= 0 && n <= ONE ? "multipart" : "resumable"; }
  function at(when: unknown, now: unknown): string {
    var g = ask.given(when), t = typeof g === "number" ? g : ask.read(String(g || ""));
    if (!isFinite(t) || !t) return "";
    var d = ask.day(t), n = ask.day(now == null ? t : now), two = function (x: number) { return (x < 10 ? "0" : "") + x; }, hm = two(d.hour) + ":" + two(d.minute);
    return d.year === n.year && d.month === n.month && d.date === n.date ? hm : d.date + " " + MON[d.month] + ", " + hm;
  }
  function device(o: any): { kind: string; label: string } {
    o = o || {}; var kind = o.coarse ? (+o.short > 0 && +o.short < 600 ? "phone" : "tablet") : "computer";
    return { kind: kind, label: "a " + kind };
  }
  function newer(o: any): Answer {
    o = o || {}; var mine = o.mine || {}, there = o.there, seen = +ask.read(mine.seen || "") || +mine.seen || 0;
    if (!there || typeof there !== "object") return { act: "save", title: "", line: "", acts: [] };
    var when = typeof there.when === "number" ? there.when : ask.read(String(there.when || ""));
    if (!isFinite(when) || when <= seen || (there.device && there.device === mine.device)) return { act: "save", title: "", line: "", acts: [] };
    var who = ask.text(there.label, 40) || "another device";
    return { act: "ask", title: "A newer copy is in your drive", line: "Use the newer copy from " + who + ", saved " + at(when, o.now) + "?", acts: ["use", "keep"] };
  }
  function status(o: any): { text: string; tone: string; act: string } {
    o = o || {}; var d = ask.text(o.drive, 40) || "your drive", t = at(o.when, o.now);
    var S = ({
      off: ["", "", ""],
      saving: ["Saving…", "", ""],
      saved: [t ? "Saved to " + d + ", " + t : "Saved to " + d, "ok", ""],
      waiting: [t ? "Saved to " + d + ", " + t : "Not saved yet", "", ""],
      offline: ["Not saved: offline", "bad", ""],
      again: ["Sign in to " + d + " again", "bad", "sign"],
      failed: ["Not saved: " + d + " could not be reached", "bad", "retry"],
      full: ["Not saved: " + d + " is full", "bad", ""],
      ask: ["A newer copy waits for your answer", "bad", "ask"]
    } as Record<string, [string, string, string]>)[o.state] || ["", "", ""];
    return { text: S[0], tone: S[1], act: S[2] };
  }
  function keepOffer(o: any): { show: boolean; ready: boolean; drive: any; line: string } {
    o = o || {}; var d = (Array.isArray(o.drives) ? o.drives : []).filter(function (x: any) { return x && x.ready && x.way === "picker"; })[0] || null;
    if (o.file || o.viewer) return { show: false, ready: false, drive: null, line: "" };
    if (!d) return { show: false, ready: false, drive: null, line: "" };
    if (o.hosted) return { show: true, ready: false, drive: d, line: "Works at the app's own web address, not inside this preview: open the app there to keep your work in " + d.name + "." };
    return { show: true, ready: true, drive: d, line: "Saved by itself into a folder of its own in your " + d.name + ", a few seconds after each change. Only the files the app makes are opened; nothing goes anywhere else." };
  }
  return { split: split, join: join, plan: plan, due: due, at: at, device: device, newer: newer, status: status, offer: keepOffer, hash: hash, quiet: QUIET, safety: SAFETY, way: way, limit: ONE };
}
