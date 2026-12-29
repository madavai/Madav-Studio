// The same script after its move, with the same fault: it writes to a figure it was handed.
interface Figures { rows: { v: number[] }[] }

export const marks = {
  clear: (figures: Figures): number => { figures.rows[0]!.v[0] = 0; return figures.rows[0]!.v[0]; },
  first: (figures: Figures): number => figures.rows[0]!.v[0]!,
};
