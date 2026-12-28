// The same script after its move. It does not know the shared name, nor whether the home of `moved` stands.
export const notes = { say: (text: string): string => `said ${text}` };
export const moved = (line: string): string => `${line} (moved)`;
export const tail = (): string => 'the last line';
export const count = (): number => 3;
