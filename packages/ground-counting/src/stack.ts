// The parts of a stacked chart: where each part of a column, a bar or one month of an area begins and ends. Values in, values out; one rule for the app and a downloaded file.
// Each part is drawn from the stack's base to its own top, the lower parts over the higher ones, so no seam can show between two parts at any size, zoom or screen:
// two boxes that only meet at an edge are rounded to the screen's pixels one by one, and a part that lies under the next cannot. There is no line between parts.

export interface StackPart {
  i: number;                                                          // its place among the values handed in
  v: number;
  top: number;                                                        // where it ends, as a percent of the stack's total, to a hundredth; the last one exactly 100
  z: number;                                                          // the larger in front
}
export interface StackParts { total: number; parts: StackPart[] }
export interface StackSigned { up: StackParts; down: StackParts; hi: number; lo: number }

// a figure below zero or not a number counts as nothing
function above(v: unknown): number { var n = +(v as number); return isFinite(n) && n > 0 ? n : 0; }

// The parts from the base up; a part of nothing is left out.
function stackParts(values: unknown): StackParts {
  var vs = (Array.isArray(values) ? values : []).map(above), total = vs.reduce(function (a, v) { return a + v; }, 0), out: StackPart[] = [], run = 0;
  if (!(total > 0)) return { total: 0, parts: [] };
  var last = -1; vs.forEach(function (v, i) { if (v > 0) last = i; });
  vs.forEach(function (v, i) {
    if (!(v > 0)) return; run += v;
    out.push({ i: i, v: v, top: i === last ? 100 : Math.round(run / total * 10000) / 100 } as StackPart);
  });
  out.forEach(function (p, k) { p.z = out.length - k; });
  return { total: total, parts: out };
}
// The same where figures below zero stand too: `up` those above zero, drawn from zero up, `down` those below it, drawn from zero down; `hi` and `lo` where the two ends are.
function stackSigned(values: unknown): StackSigned {
  var vs: any[] = Array.isArray(values) ? values : [], up = stackParts(vs), down = stackParts(vs.map(function (v) { return -v; }));
  return { up: up, down: down, hi: up.total, lo: down.total ? -down.total : 0 };
}
// An area's upper edge for each part, in the figures' own unit; every part is kept, so the areas of a month line up.
function stackTops(values: unknown): number[] { var run = 0; return (Array.isArray(values) ? values : []).map(function (v) { run += above(v); return run; }); }
// The order an area's parts are painted in: the highest first, the base last, over it.
function stackOrder(n: unknown): number[] { var o: number[] = []; for (var i = Math.max(0, Math.floor(+(n as number) || 0)) - 1; i >= 0; i--) o.push(i); return o; }

export const stackRules = { parts: stackParts, signed: stackSigned, tops: stackTops, order: stackOrder };
