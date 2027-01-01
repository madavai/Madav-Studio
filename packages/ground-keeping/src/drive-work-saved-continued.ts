// A person's work in a drive of their own, as far as it is rules: what this browser keeps of it (ids and times, never a sign-in), how a request is written and a refusal read, what the drive holds, and
// which parts a copy needs. The copy itself is `savedCopy` (drive-saved-copy-parts.ts). Nothing here signs in and nothing calls a drive: the old lines do, in their order.
import type { SmallStore } from './small-store.ts';

type Loose = any;
export interface DriveRecord { device: string; on?: boolean; drive?: string; sent?: Record<string, string>; seen?: number; first?: number; last?: number }      // `sent`: each part's sign as last sent; `seen`: the time of the drive's copy last seen; `first`, `last`: the unsaved changes
export interface DriveHolds { folder: string; names: Record<string, Loose>; main: Loose; there: { device: string; label: string; when: number } | null }
export interface DriveWorkAsk {
  small(): SmallStore;                                               // the browser's small store
  chance(): number;                                                  // a number by chance, from 0 up to 1
  read(written: Loose): number;                                      // a written time in milliseconds, or no number
}

export function driveWork(ask: DriveWorkAsk) {
  var KEY = "portal.drive-keep", MAIN = "workspace.json", FOLDER = "application/vnd.google-apps.folder";
  // a device that has no name of its own yet is given one by chance, also where the store refuses: it lasts as long as the record does
  function kept(): DriveRecord { var v: Loose = null; try { v = JSON.parse(ask.small().getItem(KEY) || "null"); } catch (e) {} v = v && typeof v === "object" && !Array.isArray(v) ? v : {}; if (!/^[a-z0-9]{8,16}$/.test(v.device || "")) v.device = (ask.chance().toString(36).slice(2) + ask.chance().toString(36).slice(2)).replace(/[^a-z0-9]/g, "").slice(0, 12); return v; }
  function keep(v: DriveRecord): void { try { ask.small().setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  // a request of two parts: what the file is, and what it holds
  function body(meta: unknown, text: string): { type: string; text: string } {
    var b = "madav" + ask.chance().toString(36).slice(2);
    return { type: "multipart/related; boundary=" + b, text: "--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(meta) + "\r\n--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + text + "\r\n--" + b + "--" };
  }
  // a refusal in one word, "" for none: of the work kept in the drive (one of no right says why in its text, `why`), and of a file chosen in it, where no right is as gone
  function refused(status: number, ok: boolean): string { return status === 401 ? "again" : status === 404 ? "gone" : ok ? "" : "net"; }
  function why(text: string): string { return /storageQuotaExceeded|quotaExceeded/.test(text) ? "full" : /rateLimit|userRateLimit/.test(text) ? "net" : "again"; }
  function lost(status: number, ok: boolean): string { return status === 404 || status === 403 ? "gone" : status === 401 ? "again" : ok ? "" : "net"; }
  function folderName(product: unknown): string { return (product || "Madav") + " work"; }
  // the questions for the folder of that name, and for what stands in it
  function folderAsk(name: string): string { return "name='" + name.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "' and mimeType='" + FOLDER + "' and trashed=false"; }
  function listAsk(folder: string): string { return "'" + folder + "' in parents and trashed=false"; }
  // what the drive holds now: its folder, its files by name (the first of each), the main file's record ({ device, label, when })
  function holds(folder: string, files: Loose[]): DriveHolds {
    var names: Record<string, Loose> = {}; files.forEach(function (f) { if (f && f.name && !f.trashed && !names[f.name]) names[f.name] = f; });
    var m = names[MAIN], p = m && m.appProperties || {};
    return { folder: folder, names: names, main: m || null, there: m ? { device: p.device || "", label: p.label || "", when: ask.read(m.modifiedTime) || 0 } : null };
  }
  // the parts a main file names, each once
  function needed(main: Loose): string[] { var need: string[] = []; ["datasets", "files"].forEach(function (g) { Object.keys(main[g] || {}).forEach(function (k) { var r = main[g][k]; if (r && r.part && need.indexOf(r.part) < 0) need.push(r.part); }); }); return need; }
  function signs(parts: { name: string; hash: string }[]): Record<string, string> { var sent: Record<string, string> = { main: "x" }; parts.forEach(function (p) { sent[p.name] = p.hash; }); return sent; }      // the signs of a copy put in place, as if it had been sent from here
  return { MAIN: MAIN, FOLDER: FOLDER, kept: kept, keep: keep, body: body, refused: refused, why: why, lost: lost, folderName: folderName, folderAsk: folderAsk, listAsk: listAsk, holds: holds, needed: needed, signs: signs };
}
