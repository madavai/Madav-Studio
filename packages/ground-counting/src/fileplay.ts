// What a set of what-if sliders does to a figure: asked by a downloaded dashboard and by a living block with a lever. Values in, values out.

type Lever = ArrayLike<unknown> | null | undefined;                   // a lever: its name stands second
export interface FilePlayed { f: number; said: [string, number][] }   // the product of (1 + percent / 100), and the sliders moved, in order

// Each slider's percent (-50 to 50, a whole number) at its lever.
function fileplayWhat(levers: ArrayLike<Lever> | null | undefined, at: ArrayLike<unknown> | null | undefined): FilePlayed {
  var f = 1, said: [string, number][] = []; ((levers || []) as Lever[]).forEach(function (L, i) { var x = Math.max(-50, Math.min(50, Math.round(+((at || [])[i] as number) || 0))); if (x) { f *= 1 + x / 100; said.push([L && L[1] != null ? String(L[1]) : "", x]); } });
  return { f: f, said: said };
}

export const fileplayRules = { what: fileplayWhat };
