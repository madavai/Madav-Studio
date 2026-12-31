// A press on a mark that stands for several members at once (a quarter: its months): a pair's value is one member or a list of them.
// `set(v)` what the grouping keeps then, `only(s, v)` whether it keeps exactly that, `join(pairs)` one pair a grouping

export type Pair = [grouping: string, members: unknown];

export function dctlSet(v: any): Record<string, 1> { var s: Record<string, 1> = {}; ([] as any[]).concat(v).forEach(function (k) { s[k] = 1; }); return s; }
export function dctlOnly(s: Record<string, unknown> | null | undefined, v: unknown): boolean { var l = Object.keys(dctlSet(v)); return !!s && Object.keys(s).length === l.length && l.every(function (k) { return !!s[k]; }); }
export function dctlJoin(pairs: readonly Pair[]): Pair[] { var by: Record<string, Pair> = {}, out: Pair[] = []; pairs.forEach(function (p) { if (by[p[0]]) by[p[0]]![1] = ([] as unknown[]).concat(by[p[0]]![1], p[1]); else out.push(by[p[0]] = [p[0], p[1]]); }); return out; }
