// Stories the old Studio's own lines were asked before they were taken away (`old/stories.json`): what stood in the stores, what was asked one after the other, and what came of each.
import fs from 'node:fs';
import { type Mode, Page, pieces } from './handed.ts';

export type Act = [Mode, string, ...unknown[]];                      // what the stores are like now, the function, what it is handed
export type Came = [unknown, string[], Record<string, string>, Record<string, string>];      // what it gave, what it asked of the stores, and what stands in the two after it
export interface Story { small?: Record<string, string>; visit?: Record<string, string>; acts: Act[] }

// A value JSON cannot hold is written as { "is": "NaN" }; sixty times A as { "is": "many", "n": 60 }, a day of the page as { "is": "day", "n": its milliseconds }.
const ODD: Record<string, unknown> = { NaN, Infinity, 'nothing': undefined, '-0': -0 };
export function back(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(back); if (!v || typeof v !== 'object') return v;
  const o = v as { is?: string; n?: number; of?: string }; if (typeof o.is === 'string') return o.is === 'many' ? (o.of ?? '') + 'A'.repeat(o.n ?? 0) : o.is === 'day' ? new Date(o.n ?? NaN) : ODD[o.is];
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, back(x)]));
}
export function told(story: Story, make: (p: Page) => Record<string, unknown>): Came[] {
  const p = new Page(); for (const which of ['small', 'visit'] as const) for (const [k, t] of Object.entries(story[which] ?? {})) p.stores[which].set(k, t);
  const set = make(p);
  return story.acts.map(([mode, f, ...given]) => {
    p.mode = mode; p.log = []; let gave: unknown;
    try { gave = (set[f] as (...a: unknown[]) => unknown)(...given.map(back)); } catch (e) { gave = { stops: (e as Error).constructor.name }; }
    return [gave === undefined ? { is: 'nothing' } : gave, p.log, Object.fromEntries(p.stores.small), Object.fromEntries(p.stores.visit)];
  });
}
export const kept = (): Record<string, [Story, Came[]][]> => JSON.parse(fs.readFileSync(new URL('./old/stories.json', import.meta.url), 'utf8'));
export { pieces };
