// A person's own work that follows them to another device through the store: boards, plans and the figures they typed or pasted (step SC-store with DM1; the owner's observation 340: "one object per person for
// their own work, changes only, pushed at once"). The browser's copy stays the offline copy; here is what is remembered of the last carrying, what is carried and in what form, whether one kind is sent, taken or
// left, and the sentences of a refusal. Who asks the store, waits and says them is the old line: change the two together with the store's half (old-studio/functions/api/store.js).
import type { SmallStore } from './small-store.ts';

type Loose = any;
type Words = (value: Loose) => string;
export interface Carried { at: string; sig: string }                   // what was last carried of a kind: its stamp at the store, a short sign of its text
export interface CarriedRecord { you: unknown; k: Record<string, Carried>; [more: string]: Loose }
export interface StoreAnswer { ok?: boolean; status?: number; v?: Loose; at?: Loose; joined?: unknown }
export interface OwnWorkAsk {
  small(): SmallStore;                                                 // what this browser keeps as texts; it may be full or refused
  you(): unknown;                                                      // who is signed in, as the store says it
  say(words: string): void;                                            // tells the person, once a visit
  pages(): Loose[];                                                    // the pages from files this browser has; stops with an error where they cannot be asked
  keeps(): { typed(page: Loose): boolean; older(page: Loose): boolean } | null | undefined;      // the workspace's one rule of what is kept
  kept(): ((name: string) => Promise<Loose>) | null;                   // a record of this browser's database by its name; null where there is none to ask
}

export function ownWorkCarried(ask: OwnWorkAsk) {
  var REC = "portal.mine";
  // one list kept under a name, read and written whole
  function kept(k: string): { read: () => Loose; write: (v: Loose) => void } { return { read: function () { try { var v = JSON.parse(ask.small().getItem(k) || "null"); return v && typeof v === "object" ? v : null; } catch (e) { return null; } },
    write: function (v) { try { ask.small().setItem(k, JSON.stringify(v)); } catch (e) { ask.say("This browser has no room left: your work is kept in your store only."); } } }; }
  // what is carried follows the workspace's one rule of what is kept (step DM3): a source set aside is carried
  // with when it was set aside (`aside`), nothing is dropped from the person's object by it; a source the person removed is no longer carried
  function sources(): Promise<Record<string, Loose> | null> {                                            // the figures typed or pasted (a page from no file): values, carried up
    var get = ask.kept(), KP = ask.keeps(), out: Record<string, Loose> = {}, l: Loose[] = []; try { l = ask.pages().filter(function (p) { return KP ? KP.typed(p) : !p.file || /^(Typed|Pasted) figures/.test(p.file); }); } catch (e) { l = []; }
    if (!get || !l.length) return Promise.resolve(null);
    return Promise.all(l.map(function (p) { return get!("page:" + p.id).then(function (r) { if (r && r.data) { out[p.id] = { at: String(p.when || ""), title: p.title, file: p.file || "", data: r.data }; if (KP && KP.older(p)) out[p.id].aside = String(p.aside); } }, function () {}); }))
      .then(function () { return Object.keys(out).length ? out : null; });
  }
  function stampOk(t: Loose): boolean { return /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(String(t || "")); }
  function sign(s: Loose): string { var h = 5381; s = String(s || ""); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return s.length + "." + h.toString(36); }
  function rec(): CarriedRecord { try { var r = JSON.parse(ask.small().getItem(REC) || "null"); return r && typeof r === "object" && r.you === ask.you() && r.k && typeof r.k === "object" ? r : { you: ask.you(), k: {} }; } catch (e) { return { you: ask.you(), k: {} }; } }
  function keep(r: CarriedRecord): void { try { ask.small().setItem(REC, JSON.stringify(r)); } catch (e) {} }
  // one kind: sent when it changed here since it was last carried (the store joins it when another device saved since), else taken
  // when the store holds a newer copy, else nothing. `was` what was last carried, `text` what stands here, `at` the store's stamp, `takes` whether a copy of the store may be put in place here
  function turn(was: Carried | null, text: string, at: string, takes: boolean): { act: "send" | "take" | ""; sig: string } {
    var sig = sign(text), here = !was ? !!text : sig !== was.sig;
    if (here) return { act: "send", sig: sig };
    return { act: !at || was && was.at === at || !takes ? "" : "take", sig: sig };
  }
  function sent(v: Loose, was: Carried | null): { v: Loose; base: string } { return { v: v, base: was ? was.at : "" }; }
  function refused(j: StoreAnswer | null | undefined): string { return j && j.status === 413 ? "Some of your own work is too large for your store: it stays in this browser." : ""; }
  // what is remembered after: the store's stamp, and the sign of what was sent, or (`sig` null) of what the store gave back
  function holds(j: StoreAnswer, txt: Words, sig: string | null): Carried { return { at: j.at, sig: sig == null ? sign(txt(j.v)) : sig }; }
  return { REC: REC, kept: kept, sources: sources, stampOk: stampOk, sign: sign, rec: rec, keep: keep, turn: turn, sent: sent, refused: refused, holds: holds };
}
