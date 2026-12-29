// Another number, written the way a figure read by `count` was written: the same words round it, the same decimals, its thousands parted or not.
import type { WrittenFigure } from './homeplan-written-figure-read.ts';

// How far a counting figure is at the moment k (0 to 1): eased out evenly enough to be seen counting.
export function ease(k: unknown): number {
  const at = Math.max(0, Math.min(1, +(k as number) || 0));
  return 1 - Math.pow(1 - at, 2);
}

export function write(c: Pick<WrittenFigure, 'pre' | 'dec' | 'sep' | 'post'> | null | undefined, v: unknown): string {
  if (!c) return '';
  let t = (+(v as number) || 0).toFixed(c.dec);
  if (c.sep) t = t.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return c.pre + t + c.post;
}

// What a counting figure shows at the moment k: from 1 on, the very text it was read from.
export function at(c: WrittenFigure | null | undefined, k: unknown): string {
  if (!c) return '';
  if (+(k as number) >= 1) return c.text;
  return write(c, c.end * ease(k));
}
