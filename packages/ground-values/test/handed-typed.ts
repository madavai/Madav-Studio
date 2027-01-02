// The table of typed cells, made once. Handed another maker, it makes the same of that.
import * as part from '../src/index.ts';

type Any = any;
export const copy = (v: Any): Any => (v == null ? v : JSON.parse(JSON.stringify(v)));
export const sets = (from: Pick<typeof part, 'typedCells'> = part) => ({ 'grid-pasted-text-split': from.typedCells() });
