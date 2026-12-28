// The same script after its move, as a part would offer it through its front door. It does not know the shared name.
const add = (a: number, b: number): number => a + b;
const twice = (n: number): number => add(n, n);

export const sums = { add, twice };
export const half = (n: number): number => n / 2;
export const spare = (): string => 'nobody asks for this';
