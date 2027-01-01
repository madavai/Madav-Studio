// Two small choices about a data source's sheet, kept on this device: which of the totals under it show ({ sum: 0 } is one that does not), and whether a word of the column is offered while its
// first letters are typed.
import type { SmallStore } from './small-store.ts';

export interface ChoicesAsk { small(): SmallStore }

export function smallChoices(ask: ChoicesAsk) {
  // every choice as it is kept; with a name, that one is put on or off first
  function sums(k?: string, on?: boolean): Record<string, any> { var o: Record<string, any> = {}; try { o = JSON.parse(ask.small().getItem("portal.sums") || "{}") || {}; if (k) { if (on) delete o[k]; else o[k] = 0; ask.small().setItem("portal.sums", JSON.stringify(o)); } } catch (e) {} return o; }
  // whether a word is offered; with yes or no, that is kept first
  function offers(on?: boolean): boolean { try { if (on === false) ask.small().setItem("portal.offers", "0"); else if (on) ask.small().removeItem("portal.offers"); return ask.small().getItem("portal.offers") !== "0"; } catch (e) { return on !== false; } }
  return { sums: sums, offers: offers };
}
