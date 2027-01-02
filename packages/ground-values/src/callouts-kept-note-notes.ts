// The notes on a chart's points, as they are kept: a list of { p, t }, the point by its part's name and the note's words, on one line or two. A chart holds 6 notes at
// most, each point once, each note 80 letters on two lines at most. How a point is named is the canvas's one rule, and is handed in (`ask.name`).
//   LIM                    the limits: `n` notes, `t` letters; and how wide a note is drawn (`w`) and how far from its mark (`gap`), which the drawing asks
//   clean(co)              the notes as they are kept, or null where there is none
//   ways(co, have)         the notes whose point the drawing holds now, each with its place in the list (`i`), and how many are hidden
import type { Loose, Raw } from '@madav-studio/ground-figures';

export interface Note { p: string; t: string }

export function notesKept(ask: { name(v: unknown): string }) {
  var LIM = { n: 6, t: 80, w: 168, gap: 8 };
  function words(t: unknown): string {
    if (typeof t !== "string") return "";
    var lines = t.replace(/\r\n?/g, "\n").split("\n").map(function (l) { return l.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim(); }).filter(Boolean).slice(0, 2);
    return lines.join("\n").slice(0, LIM.t);
  }
  function clean(co: unknown): Note[] | null {
    if (!Array.isArray(co)) return null; var out: Note[] = [], seen: Loose = {};
    co.forEach(function (c: Raw) {
      if (out.length >= LIM.n || !c || typeof c !== "object") return;
      var p = ask.name(c.p), t = words(c.t); if (!p || !t || seen[p]) return;
      seen[p] = 1; out.push({ p: p, t: t });
    });
    return out.length ? out : null;
  }
  function ways(co: unknown, have: unknown): { on: (Note & { i: number })[]; hid: number } {
    var H: Loose = {}; (Array.isArray(have) ? have : []).forEach(function (h) { var n = ask.name(h); if (n) H[n] = 1; });
    var on: (Note & { i: number })[] = [], hid = 0; (clean(co) || []).forEach(function (c, i) { if (H[c.p]) on.push({ p: c.p, t: c.t, i: i }); else hid++; });
    return { on: on, hid: hid };
  }
  return { LIM: LIM, clean: clean, ways: ways };
}
