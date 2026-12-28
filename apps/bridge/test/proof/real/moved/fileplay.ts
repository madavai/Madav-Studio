// For the check alone: the old Studio's smallest rule of values (old-studio/templates/fileplay.js), as a moved part would offer it.
// The file itself is not moved by this: the check takes it out of a copy of the old Studio and lets the bridge carry this one.
type Lever = readonly [unknown, unknown?];

function what(levers: readonly Lever[] | null, at: readonly unknown[] | null): { f: number; said: [string, number][] } {
  let f = 1;
  const said: [string, number][] = [];
  (levers ?? []).forEach((lever, i) => {
    const x = Math.max(-50, Math.min(50, Math.round(Number((at ?? [])[i]) || 0)));
    if (x) { f *= 1 + x / 100; said.push([lever && lever[1] != null ? String(lever[1]) : '', x]); }
  });
  return { f, said };
}

export const fileplay = { what };
