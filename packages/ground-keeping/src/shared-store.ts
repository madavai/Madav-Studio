// What everyone who signs in shares through the store at the web address: the actions and decisions, and the lines of the activity trail. This is the browser's half of one fixed rule, the store has the other
// (functions/api/store.js: change the two together): the later change of an action stays, what was removed stays removed, a line of the trail stands once.
// Changes only: where the store answers from its objects, a send carries what changed here since the last one, and takes back what changed there. Nothing here sends: it says what is sent, and where to.
import type { SmallStore } from './small-store.ts';

type Loose = any;
export interface SharedAct { id: string; kind: string; text: string; who: string; due: string; done: boolean; ch?: string }      // `ch`: when it was changed last
export interface TrailLine { at: string; what: string; page?: string; id?: string }
export interface Unsent { a: Record<string, number>; g: Record<string, number>; t: TrailLine[] }                          // what changed here since the last send: the actions changed, those removed, the trail's new lines
export interface SharedAsk {
  small(): SmallStore;                                               // the browser's small store
  tidy(list: unknown): SharedAct[];                                  // the actions of a list, cleaned
  known(line: TrailLine): TrailLine;                                 // a line of the trail with what it is known by
  most: number;                                                      // how many lines of the trail are kept
}
type Marks = Record<string, string>;

export function sharedStore(ask: SharedAsk) {
  var GONE = "portal.actions-gone", AT = "/api/store";
  // what of an action counts as a change, as one text; and that of every action here
  function mark(a: SharedAct): string { return JSON.stringify([a.kind, a.text, a.who, a.due, a.done]); }
  function marks(acts: SharedAct[]): Marks { var was: Marks = {}; acts.forEach(function (a) { was[a.id] = mark(a); }); return was; }
  // what was removed here and when, by its name: the 600 newest are remembered
  function gone(): Record<string, string> { try { var g = JSON.parse(ask.small().getItem(GONE) || "{}"); return g && typeof g === "object" && !Array.isArray(g) ? g : {}; } catch (e) { return {}; } }
  function keepGone(g: Record<string, string>): void { try { var ids = Object.keys(g).sort(function (x, y) { return g[x]! < g[y]! ? 1 : -1; }).slice(0, 600), g2: Record<string, string> = {}; ids.forEach(function (id) { g2[id] = g[id]!; }); ask.small().setItem(GONE, JSON.stringify(g2)); } catch (e) {} }
  function takeGone(g: unknown): void { try { if (g && typeof g === "object") ask.small().setItem(GONE, JSON.stringify(g)); } catch (e) {} }      // the store's own list, whole
  // what changed since the last look (`was`) gets the time of its change, and waits to be sent
  function stamp(acts: SharedAct[], was: Marks, unsent: Unsent, now: string): void {
    var have: Record<string, number> = {}, g = gone(), any = false;
    acts.forEach(function (a) { have[a.id] = 1; if (was[a.id] !== mark(a)) { a.ch = now; unsent.a[a.id] = 1; } });
    Object.keys(was).forEach(function (id) { if (!have[id]) { g[id] = now; unsent.g[id] = 1; delete unsent.a[id]; any = true; } });
    if (any) keepGone(g);
  }
  // what the store sent since the last stamp joined with what is here: of two forms of an action the one changed later stays, one changed here and not yet sent stays; what was removed goes; a line
  // of the trail once. The list of actions is written into as it is joined, and the one given back is what stands
  function join(j: Loose, acts: SharedAct[], unsent: Unsent, trails: TrailLine[]): { acts: SharedAct[]; gone: Record<string, string>; trail: TrailLine[] } {
    var by: Record<string, number> = {}, went = j.gone && typeof j.gone === "object" ? j.gone : {}, g = gone();
    acts.forEach(function (a, i) { by[a.id] = i; });
    ask.tidy(j.actions).forEach(function (a) { var i = by[a.id]; if (i === undefined) { acts.unshift(a); return; } if (unsent.a[a.id] && (acts[i]!.ch || "") > (a.ch || "")) return; acts[i] = a; });
    Object.keys(went).forEach(function (id) { var t = String(went[id] || ""); g[id] = t; acts = acts.filter(function (a) { return a.id !== id || unsent.a[id] && (a.ch || "") > t; }); });
    return { acts: acts, gone: g, trail: (Array.isArray(j.trail) ? j.trail : []).concat(trails) };
  }
  function tidyTrail(list: Loose[]): TrailLine[] { var seen: Record<string, number> = {}; return list.filter(function (t) { if (!t || typeof t.what !== "string" || typeof t.at !== "string") return false; var k = t.at + "|" + t.what + "|" + (t.page || ""); if (seen[k]) return false; seen[k] = 1; return true; })
    .sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }).slice(0, ask.most).map(ask.known); }
  // one send: its address and what goes with it. A viewer sends nothing (`reads`), and nothing changed here is a read of what changed since; the first send, and always with the one key (no objects): everything
  function send(reads: boolean, objects: boolean, at: string, out: Unsent, acts: SharedAct[], trails: TrailLine[]): { url: string; how: RequestInit } {
    var url = AT;
    if (reads || objects && at && !(out.t.length || Object.keys(out.a).length || Object.keys(out.g).length)) {
      if (objects && at) url += "?since=" + encodeURIComponent(at); return { url: url, how: { credentials: "same-origin" } };
    }
    var g = gone(), body: Loose;
    if (objects && at) { var gg: Record<string, string> = {}; Object.keys(out.g).forEach(function (id) { if (g[id]) gg[id] = g[id]!; });
      body = { actions: acts.filter(function (a) { return out.a[a.id]; }), gone: gg, trail: out.t, since: at }; }
    else body = { actions: acts, gone: g, trail: trails };
    return { url: url, how: { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } };
  }
  // a send that failed waits again, before what changed meanwhile
  function takeBack(out: Unsent, unsent: Unsent): void { Object.keys(out.a).forEach(function (id) { unsent.a[id] = 1; }); Object.keys(out.g).forEach(function (id) { unsent.g[id] = 1; }); unsent.t = out.t.concat(unsent.t); }
  // the older actions the store keeps beyond the latest shown: asked a page back, by the oldest here, its stamp with its id (of two of the same millisecond none is skipped); those not here are added
  function olderAt(acts: SharedAct[]): string {
    var last = acts.reduce(function (m, a) { var k = a.ch && a.ch + "|" + a.id; return k && (!m || k < m) ? k : m; }, "");
    return AT + (last ? "?before=" + encodeURIComponent(last) : "");
  }
  function older(list: unknown, acts: SharedAct[]): void { var have: Record<string, number> = {}; acts.forEach(function (a) { have[a.id] = 1; }); ask.tidy(list).forEach(function (a) { if (!have[a.id]) acts.push(a); }); }
  // what is said of a save the store refuses, by its number: three fixed sentences, each in the word list; "" for an address with no store at all
  var NO: Record<number, string> = { 401: "Your sign-in has run out: sign in again to share your changes.", 403: "Only an editor changes what everyone sees: your change is kept in this browser only." },
    NO_ELSE = "The shared store did not keep your change: it is kept in this browser only.";
  function refusal(status: number, on: boolean): string { return !NO[status] && status !== 503 && status !== 413 && !on ? "" : NO[status] || NO_ELSE; }
  return { marks: marks, keepGone: keepGone, takeGone: takeGone, stamp: stamp, join: join, tidyTrail: tidyTrail, send: send, takeBack: takeBack, olderAt: olderAt, older: older, refusal: refusal };
}
