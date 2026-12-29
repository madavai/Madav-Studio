// A length in a unit. What is kept stays in inches, to a hundredth; a screen may say it in inches, centimetres or points. One rule says each unit, and
// the figure a length is said as: the simplest one, to as few decimals as it takes, that is kept as the same length (1 in is 2.54 cm; 2.5 cm typed is
// kept as 0.98 in and said again as 2.5 cm). It keeps nothing and names nothing of what is measured, so any place that shows lengths can ask it.

export type UnitName = 'in' | 'cm' | 'pt';
// Every length of a unit in the unit itself.
export interface Unit {
  name: UnitName;
  k: number;           // how many of it to the inch
  dec: number;         // the decimals a figure of it is written to
  step: number;        // the step of a field
  snap: number;        // the step things snap to
  grid: number;        // its grid
  fig: number;         // its ruler's figure, middle mark and tick
  mid: number;
  tick: number;
}

const UNIT_OF: Readonly<Record<UnitName, readonly [number, number, number, number, number, number, number, number]>> = {
  in: [1, 2, 0.1, 0.1, 0.5, 1, 0.5, 0.1],
  cm: [2.54, 2, 0.1, 0.2, 1, 1, 0.5, 0.1],
  pt: [72, 1, 1, 6, 36, 72, 36, 6],
};
// A length as it is kept: to a hundredth. The canvas has the same rule for all it keeps, and it has not moved yet.
const kept = (x: number): number => Math.round(x * 100) / 100;

// The units there are, in their order. (The mark says that asking changes nothing: a made script that uses no unit leaves this file out.)
export const UNITS: readonly string[] = /* @__PURE__ */ Object.keys(UNIT_OF);

// Another name is inches.
export function unit(name?: unknown): Unit {
  const u = (Object.prototype.hasOwnProperty.call(UNIT_OF, name as PropertyKey) ? name : 'in') as UnitName, a = UNIT_OF[u];
  return { name: u, k: a[0], dec: a[1], step: a[2], snap: a[3], grid: a[4], fig: a[5], mid: a[6], tick: a[7] };
}

// The figure v inches are said as in that unit. `typed`: a figure typed in that unit is said again as long as it is kept as v, so 3.64 cm typed
// stays 3.64 though 3.63 is as near.
export function inUnit(v: unknown, name?: unknown, typed?: unknown): number {
  const U = unit(name), x = typeof v === 'number' ? v : NaN;
  if (!isFinite(x)) return NaN;
  const want = kept(x);
  if (typeof typed === 'number' && isFinite(typed) && kept(typed / U.k) === want) return typed;
  for (let d = 0; d <= U.dec; d++) { const p = Math.pow(10, d), s = Math.round(x * U.k * p) / p; if (kept(s / U.k) === want) return s; }
  return Math.round(x * U.k * Math.pow(10, U.dec)) / Math.pow(10, U.dec);
}

// The inches a figure of that unit is.
export function ofUnit(f: unknown, name?: unknown): number {
  const U = unit(name), x = typeof f === 'number' ? f : NaN;
  return isFinite(x) ? x / U.k : NaN;
}
