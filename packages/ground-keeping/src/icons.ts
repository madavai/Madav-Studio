// Icons of one's own, as this browser keeps them: values, never markup, cleaned by one rule whoever hands them over (the person's own file, the browser's store, a backup that is put back).
// A kept icon is { n, t, s: [[0 | 1, "M…"]] } (outlines in whole numbers on 2400, 1: filled) or { n, t, src } (a fixed picture of at most 300,000 letters); its name begins with "u-", one that
// is built into the app with "y-". Sixty at most. How an icon is read from a file, and how it is drawn, is not here.
import type { SmallStore } from './small-store.ts';

export interface OwnIcon { n: string; t: string; s?: [number, string][]; src?: string }
export interface OwnIconsAsk {
  small(): SmallStore;
  longest: number;                                                   // how many letters an icon's name may have
  again(): void;                                                     // the picker reads what is kept once more: it has changed
}

export function ownIcons(ask: OwnIconsAsk) {
  var OWN = "portal.icons-own", OWN_MAX = 60, OWN_ID = /^[uy]-[a-z0-9]+(?:-[a-z0-9]+)*$/, PICT = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/, DPATH = /^[MLCZ0-9 .-]+$/;
  function oneLine(v: unknown, n: number): string { return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function ownClean(v: any): OwnIcon | null {
    if (!v || typeof v !== "object" || typeof v.n !== "string" || v.n.length > ask.longest || !OWN_ID.test(v.n)) return null;
    var o: OwnIcon = { n: v.n, t: oneLine(v.t, 60) || "My icon" };
    if (typeof v.src === "string") { if (v.src.length > 300000 || !PICT.test(v.src)) return null; o.src = v.src; return o; }
    if (!Array.isArray(v.s)) return null; var len = 0;
    o.s = v.s.slice(0, 200).filter(function (x: any) { return Array.isArray(x) && (x[0] === 0 || x[0] === 1) && typeof x[1] === "string" && x[1].length <= 60000 && DPATH.test(x[1]) && (len += x[1].length) <= 120000; }).map(function (x: any) { return [x[0], x[1]]; });
    return o.s!.length ? o : null;
  }
  function mine(x: OwnIcon | null): boolean | null { return x && x.n.charAt(0) === "u"; }
  function ownList(): OwnIcon[] { try { var v = JSON.parse(ask.small().getItem(OWN) || "{}"); return (Array.isArray(v.list) ? v.list : []).map(ownClean).filter(mine).slice(0, OWN_MAX); } catch (e) { return []; } }
  // what someone else's document brings: read by the same rule before it is kept
  function rule(v: any): { v: 1; list: OwnIcon[] } { return { v: 1, list: (v && Array.isArray(v.list) ? v.list : []).map(ownClean).filter(mine).slice(0, OWN_MAX) }; }
  function ownPut(list: OwnIcon[]): boolean { try { ask.small().setItem(OWN, JSON.stringify({ v: 1, list: list })); return true; } catch (e) { return false; } }
  function named(n: string, words: unknown): boolean { var list = ownList(), v = list.filter(function (x) { return x.n === n; })[0], w = oneLine(words, 60); if (!v || !w) return false; v.t = w; ownPut(list); ask.again(); return true; }
  function dropped(n: string): boolean { var list = ownList(), k = list.filter(function (x) { return x.n !== n; }); if (k.length === list.length) return false; ownPut(k); ask.again(); return true; }
  return { KEY: OWN, MOST: OWN_MAX, oneLine: oneLine, clean: ownClean, list: ownList, rule: rule, put: ownPut, named: named, dropped: dropped };
}
