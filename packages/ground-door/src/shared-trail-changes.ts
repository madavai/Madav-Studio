// The trail of changes: every change a reader makes with the app's tools, a line each with its time and its page. What counts as a line, what it is known by, and which lines stand. Values in, values out:
// when a line is written, by whom, what this browser keeps and what goes to the store everyone shares stay with the page (shell/shared.js, "what was changed here").
type Loose = any;
// As it is kept in this browser under `portal.trail`, letter for letter: when (`at`), `what`, on which `page`, `who` where the sign-in is known
export interface TrailLine { at: string; what: string; page?: string; who?: string; id?: string }
export interface KeptLine extends TrailLine { id: string }

export function trailLines(most: number) {                            // `most`: how many lines are kept
  function counts(t: Loose): boolean { return t && typeof t.what === "string" && typeof t.at === "string"; }
  // A line is known by when, what and where, so two tabs' lines are told apart and both stand. The mark is written into the line given, and that very line is given back
  function known(t: TrailLine): KeptLine { var s = t.at + "|" + t.what + "|" + (t.page || ""), h = 5381, i; for (i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; t.id = "t" + h.toString(36) + s.length.toString(36); return t as KeptLine; }
  // What this browser kept, as the app opens: the lines that count, in the order they lie
  function kept(list: Loose[]): KeptLine[] { return list.filter(counts).slice(0, most).map(known); }
  // The lines of two tabs: those that count, each once, the newest first
  function clean(v: unknown): KeptLine[] { var seen: Record<string, number> = {}; return (Array.isArray(v) ? v : []).filter(counts).map(known).filter(function (t) { return !seen[t.id] && (seen[t.id] = 1); }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; }).slice(0, most); }
  // The lines left when one is cleared by hand: every line with its mark goes
  function without(trails: KeptLine[], t: KeptLine): KeptLine[] { return trails.filter(function (x) { return x.id !== t.id; }); }
  return { known: known, kept: kept, clean: clean, without: without };
}
