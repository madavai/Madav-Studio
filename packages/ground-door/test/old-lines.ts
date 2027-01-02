// The lines as they stood in the old scripts before this part was cut out of them, and the dice the made-up stories are thrown with: the same story comes every time.
import fs from 'node:fs';

type Raw = any;
const old = (f: string): string => fs.readFileSync(new URL(`./old/${f}`, import.meta.url), 'utf8');
export const OLD_TRAIL = old('shared-trail-changes.js');             // of a script that was not strict
// icons.js was strict, and is
export const oldIcons: Raw = new Function(`"use strict";\n${old('icons-unpacking.js')}\nreturn { bytes, unzip, gunzip };`)();
// The two rules of the trail that stood by themselves, as the old lines declare them
export const oldTrail: Raw = new Function(`var TR_MAX = 200;\n${OLD_TRAIL.split('\n').filter((l) => /^ {2}function tr(Id|Clean)\(/.test(l)).join('\n')}\nreturn { known: trId, clean: trClean };`)();

export function dice(seed: number) {
  let s = seed >>> 0;
  const roll = (): number => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  return { roll, upto: (n: number): number => Math.floor(roll() * n), one: <T>(list: readonly T[]): T => list[Math.floor(roll() * list.length)]!, often: (p: number): boolean => roll() < p };
}
