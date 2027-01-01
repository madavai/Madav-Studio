// A kept record counts as a change of the work: a record kept, forgotten or put back is told once it is done, as a name written is. One that failed is not told, and whoever asked hears its answer as it came.
// Whose function it is and who is told are asked at each call, never held.

export type Keeps = (this: unknown, ...given: any[]) => any;
export interface CountsAsk { home(): unknown; told(): (answer: unknown) => unknown }

export function countsAsChange(f: Keeps, ask: CountsAsk): Keeps {
  return function () { var r = f.apply(ask.home(), arguments as unknown as any[]); if (r && r.then) r.then(ask.told(), function () {}); return r; };
}
