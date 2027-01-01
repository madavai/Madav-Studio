// The looks used last, kept on this device alone and never sent: [[what, value], ...], the newest first. What is no look is dropped as the list is read, so nothing but values is kept.
// However long the list, the newest of each kind stays: it is what the quick bar's button does.
import type { SmallStore } from './small-store.ts';

export type LookUsed = [string, string | number];                    // what was chosen, and its value

export function looksUsedLast(ask: { small(): SmallStore }) {
  var LATELY = "portal.lately", KEPT = 24;
  // the names a look is kept under: a name that is not here is never kept, and one kept under it before is dropped
  var LOOK = /^(f\.(b|i|u|s|al|an|font|pt|wrap|ind|fill|c|hl|fw|case|dir|list|lh)|nf\.(k|p|d|cur|th|ng)|cv\.k|cs|bd)$/;
  function lately(put?: LookUsed): LookUsed[] {
    var l: any = null; try { l = JSON.parse(ask.small().getItem(LATELY) || "null"); } catch (e) {}
    l = (Array.isArray(l) ? l : []).filter(function (x: any) { return Array.isArray(x) && x.length === 2 && LOOK.test(x[0]) && (typeof x[1] === "number" ? isFinite(x[1]) : typeof x[1] === "string" && x[1].length <= 80); });
    if (put) { l = [put].concat(l.filter(function (x: any) { return x[0] !== put[0] || (x[1] !== put[1] && !/^(f\.(pt|ind|lh)|nf\.d)$/.test(x[0])); })).filter(function (x, i, a) { return i < KEPT || !a.slice(0, i).some(function (y) { return y[0] === x[0]; }); }); try { ask.small().setItem(LATELY, JSON.stringify(l)); } catch (e) {} }
    return l;
  }
  return { LOOK: LOOK, lately: lately };
}
