// Everything kept in this browser as one document, which is a person's backup, and such a document read again. Whatever is kept under a name of the app's own goes along, so what is added later is
// carried without any work. It is the person's own data: nothing here sends it anywhere. A document of before the names were neutral is read under the names of today.
import type { ListedStore } from './ingest-browser-store-unsaved.ts';

type Loose = any;
export interface Backup { kind: string; v?: number; when: Loose; app?: unknown; local: Record<string, Loose>; kept: Record<string, Loose>; head?: Loose }
export interface BackupAsk {
  small(): ListedStore;                                              // the browser's small store
  now(): string;                                                     // the time of now, as it is written down
  renamed(name: string): string;                                     // the name of today for an older one
  apart(): ((doc: unknown) => Loose) | null;                         // how the workspace takes a document apart (nothing for what is none); nothing at all where there is no workspace
}

export function workBackup(ask: BackupAsk) {
  var OURS = /^(portal\.|portal-)/;
  // which names go along. What was found stands also where the store stops halfway
  function keys(): string[] { var out: string[] = []; try { for (var i = 0; i < ask.small().length; i++) { var k = ask.small().key(i) as string; if (OURS.test(k) && k !== "portal-normal") out.push(k); } } catch (e) {} return out.sort(); }
  // what the small store holds under them. A store that refuses stops here, and nothing is caught: nothing is said of a backup that was not made
  function held(): Record<string, string | null> { var local: Record<string, string | null> = {}; keys().forEach(function (k) { local[k] = ask.small().getItem(k); }); return local; }
  function form(app: unknown, local: Record<string, string | null>, kept: Loose): Backup { return { kind: "portal.backup", v: 1, when: ask.now(), app: app, local: local, kept: kept }; }
  function fileName(stem: string): string { return stem + "-backup-" + ask.now().slice(0, 10) + ".json"; }
  // what it holds, in lines: a name and a number
  function count(doc: Backup): [string, number][] {
    function arr(k: string): number { try { var a = JSON.parse(doc.local[k] || "[]"); return Array.isArray(a) ? a.length : 0; } catch (e) { return 0; } }
    function keysOf(k: string): number { try { var a = JSON.parse(doc.local[k] || "{}"); return a && typeof a === "object" ? Object.keys(a).length : 0; } catch (e) { return 0; } }
    function co(k: string): boolean { return k.indexOf("company|") === 0 || k === "company"; }
    var up = Object.keys(doc.kept).filter(function (k) { return k.indexOf("page:") !== 0 && !co(k); }).length;
    return [["Design themes", doc.local["portal.company"] || Object.keys(doc.kept).some(co) ? 1 : 0], ["Uploaded files", up], ["Pages from files", Object.keys(doc.kept).filter(function (k) { return k.indexOf("page:") === 0; }).length], ["Sections of your own", doc.head ? doc.head.sections.own.length : 0], ["Slides of your own", arr("portal.slides")], ["Pages with KPIs arranged", keysOf("portal.widgets")], ["Saved filters", keysOf("portal.saved-filters")], ["Actions and decisions", arr("portal.actions")]];
  }
  // what a file says: the document, and whether it is a backup. A workspace's document, or a backup made before the workspace had one: both are taken apart the same way (local names, records)
  function read(text: string): { doc: Loose; ok: boolean } {
    var doc: Loose = null; try { doc = JSON.parse(text); } catch (e) {}
    var way = ask.apart(), parts = way ? way(doc) : null, ok: Loose;
    if (parts) { doc = { kind: doc.kind, when: parts.when, local: parts.local, kept: parts.kept, head: parts.head }; ok = true; }
    else ok = !way && doc && (doc.kind === "portal.backup" || doc.kind === "dtc-backup") && doc.local && typeof doc.local === "object" && !Array.isArray(doc.local) && doc.kept && typeof doc.kept === "object" && !Array.isArray(doc.kept);
    // a backup made before the names were neutral keeps dtc-<name>: each is read under its name of today; what is kept under that name itself comes first
    if (ok) { var L: Record<string, string> = {}; Object.keys(doc.local).forEach(function (k) { var n = ask.renamed(k); if (OURS.test(n) && typeof doc.local[k] === "string" && (!(n in L) || k === n)) L[n] = doc.local[k]; }); doc.local = L; }
    return { doc: doc, ok: !!ok };
  }
  return { keys: keys, held: held, form: form, fileName: fileName, count: count, read: read };
}
