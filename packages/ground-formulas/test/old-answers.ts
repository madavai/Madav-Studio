// What the old Studio's own lines answered, recorded before they were taken away: `old/<piece>.json`, a function's name → [what it is given, what it answered].
// The figures many cases share stand once, under "figures"; { "is": "figures", "at": 3 } is the fourth of them.
import assert from 'node:assert/strict';
import fs from 'node:fs';

// A value JSON cannot hold is written as { "is": "NaN" }; a thing that has an `is` of its own as { "is": "object", "of": { … } }.
const ODD: Record<string, unknown> = { 'NaN': NaN, 'Infinity': Infinity, '-Infinity': -Infinity, '-0': -0, 'undefined': undefined };

// Asks each function what the old one was asked, and says every answer that is another one. It gives the number of answers compared.
export async function asBefore(piece: string, asked: Readonly<Record<string, (...given: never[]) => unknown>>): Promise<number> {
  const { figures = [], ...kept } = JSON.parse(fs.readFileSync(new URL(`./old/${piece}.json`, import.meta.url), 'utf8')) as Record<string, [unknown[], unknown][]>;
  const back = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(back);
    if (v && typeof v === 'object' && 'is' in v && v.is === 'object') return Object.fromEntries(Object.entries((v as unknown as { of: object }).of).map(([k, x]) => [k, back(x)]));
    if (v && typeof v === 'object') return 'is' in v ? (v.is === 'figures' ? back(figures[(v as unknown as { at: number }).at]) : ODD[v.is as string]) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, back(x)]));
    return v;
  };
  assert.deepEqual(Object.keys(kept).sort(), Object.keys(asked).sort(), 'every function of the piece has its old answers');
  let compared = 0;
  for (const [name, cases] of Object.entries(kept)) {
    for (const [given, answer] of cases) {
      let now: unknown;
      try { now = await asked[name]!(...(back(given) as never[])); } catch (e) { now = { error: (e as Error).message }; }
      assert.deepStrictEqual(now, back(answer), `${name}(${JSON.stringify(given)})`);
      compared += 1;
    }
  }
  return compared;
}
