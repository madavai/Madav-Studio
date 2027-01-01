// Which ideas were looked at or put away, kept on this device; and, for this visit alone, the places data was just loaded into, whose tiles are offered ideas again. What is kept is cleaned by
// the rule of the ideas and never read raw; which ideas are new, and what an answer does to them, is that rule's too: it is handed in by name.
// It is read once and held, and for each place the tiles that stood there last are remembered: a page makes one set and keeps it. `kept || load()`: a slide asks at every nudge, and what is held is
// asked without a call.
import type { SmallStore } from './small-store.ts';

export type Looked = Record<string, any>;                            // a place → a tile's or a thing's id → "new", "seen" or "off"
export interface IdeaRules {
  cleanKept(raw: unknown): Looked; meet(kept: Looked | null, place: string, ids: string[], why: string): Looked;
  stateOf(kept: Looked, place: string, id: string): string; mark(kept: Looked, place: string, id: string, state: string): Looked; shown(kept: Looked, place: string, ids: unknown, o: unknown): unknown;
}
export interface LookedAsk { small(): SmallStore; visit(): SmallStore; rules: IdeaRules }      // `visit`: the store that ends with the visit

export function ideasLookedAt(ask: LookedAsk) {
  var KEY = "portal.ideas", MADE = "portal.ideas.made", kept: Looked | null = null, memo: Record<string, string> = {};
  function load(): Looked { if (kept) return kept; var raw = {}; try { raw = JSON.parse(ask.small().getItem(KEY) || "{}"); } catch (e) { raw = {}; } kept = ask.rules.cleanKept(raw); return kept; }
  function save(): void { try { ask.small().setItem(KEY, JSON.stringify(kept)); } catch (e) {} }
  function madeList(): string[] { try { var l = JSON.parse(ask.visit().getItem(MADE) || "[]"); return Array.isArray(l) ? l.filter(function (x) { return typeof x === "string"; }).slice(0, 40) : []; } catch (e) { return []; } }
  function made(place: string): void { var l = madeList(); if (l.indexOf(place) < 0) l.push(String(place)); try { ask.visit().setItem(MADE, JSON.stringify(l)); } catch (e) {} delete memo[place]; }
  function meet(place: string, ids0: unknown[] | null): void {
    var ids = (ids0 || []).map(String), sig = ids.join(","), l = madeList(), m = ids.length > 0 && l.indexOf(place) >= 0;
    if (!m && memo[place] === sig) return; memo[place] = sig;
    var was = JSON.stringify(kept || load()), now = ask.rules.meet(kept, place, ids, m ? "made" : "");
    if (m) { l.splice(l.indexOf(place), 1); try { ask.visit().setItem(MADE, JSON.stringify(l)); } catch (e) {} }
    if (JSON.stringify(now) !== was) { kept = now; save(); }
  }
  function state(place: string, id: string): string { return ask.rules.stateOf(kept || load(), place, id); }
  function mark(place: string, id: string, st: string): void { kept = ask.rules.mark(kept || load(), place, id, st); save(); }
  function shown(place: string, ids: unknown, o: unknown): unknown { return ask.rules.shown(kept || load(), place, ids, o); }
  return { made: made, meet: meet, state: state, mark: mark, shown: shown };
}
