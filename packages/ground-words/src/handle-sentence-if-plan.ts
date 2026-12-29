// The sentence under a chart whose marks a person has dragged: a what-if, or money poured from one bar into another.
const fin = (v: unknown): number => { const x = +(v as number); return isFinite(x) ? x : 0; };

export interface Handled { kind?: string; n?: unknown; total?: unknown; real?: unknown; fmt?: (v: number) => string }

export function handleSays(o?: Handled | null): string {
  o = o || {};
  const fmt = typeof o.fmt === 'function' ? o.fmt : (v: number) => String(Math.round(v)), ch = fin(o.total) - fin(o.real);
  if (o.kind === 'plan') return 'Plan, not data: ' + (o.n === 1 ? '1 move' : fin(o.n) + ' moves') + ' \u00b7 the total stays ' + fmt(fin(o.total));
  return 'What if ' + fmt(fin(o.total)) + ' \u00b7 really ' + fmt(fin(o.real)) + ', ' + (ch >= 0 ? '+' : '\u2212') + fmt(Math.abs(ch));
}
