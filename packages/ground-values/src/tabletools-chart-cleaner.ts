// A chart's description as a slide keeps it: plain values alone. Words of 600 letters at most, 60 entries of a list and 60 keys of a group at most, six deep, and a key only
// by its pattern. What the canvas knows of an object and of a colour is handed in (`ask`), by name.
//   plain(v, d)        a value at depth `d`, and nothing (undefined) where it is no plain value
//   chartPlain(k)      a description: `plain`, and what it keeps by a reader's own words as it is: the colours of its legend and of its parts, and its order by hand, whose
//                      list for several groupings together stands under "*"
import type { Loose, Raw } from '@madav-studio/ground-figures';

export function chartCleaner(ask: { isObj(v: unknown): boolean; readonly HEX: RegExp }) {
  // The colours a chart's members wear, by their names, which are the reader's own words ("North bay"): a name as it is, a colour as six digits.
  function namedInks(c: Loose): Loose { var o: Loose = {}; Object.keys(c).slice(0, 60).forEach(function (k) { if (k.length <= 200 && !/[\u0000-\u001f]/.test(k) && k !== "__proto__" && typeof c[k] === "string" && ask.HEX.test(c[k])) o[k] = c[k].toUpperCase(); }); return o; }
  function chartPlain(k: Raw): Raw {
    var o = plain(k, 0); ["colors", "pc"].forEach(function (x) { if (ask.isObj(k[x])) o[x] = namedInks(k[x]); });
    if (ask.isObj(k.hand) && Array.isArray(k.hand["*"])) { o.hand = ask.isObj(o.hand) ? o.hand : {}; o.hand["*"] = plain(k.hand["*"], 1); } return o;
  }
  function plain(v: Raw, d: number): Raw {
    if (v === null || typeof v === "boolean") return v;
    if (typeof v === "number") return isFinite(v) ? v : undefined;
    if (typeof v === "string") return v.slice(0, 600);
    if (d >= 6 || typeof v !== "object") return undefined;
    if (Array.isArray(v)) { var a: Raw[] = []; v.slice(0, 60).forEach(function (x) { x = plain(x, d + 1); if (x !== undefined) a.push(x); }); return a; }
    var o: Loose = {};
    Object.keys(v).slice(0, 60).forEach(function (k) { if (!/^[A-Za-z_$][\w$-]{0,39}$/.test(k) || k === "__proto__" || k === "constructor" || k === "prototype") return; var x = plain(v[k], d + 1); if (x !== undefined) o[k] = x; });
    return o;
  }
  return { chartPlain: chartPlain, plain: plain };
}
