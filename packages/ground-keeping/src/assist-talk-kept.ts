// The conversation with the assistant, kept per document in this browser: what was said, never the page's figures. A description it offered is kept with it while it is small, so that it
// can still be drawn after the page is loaded again. Thirty documents, forty messages each; the document spoken of longest ago goes first.
import type { SmallStore } from './small-store.ts';

export type Message = Record<string, any>;                           // { who: "me" | "ai", text or card, at }, and what the panel keeps beside them
export interface Talks { v: number; docs: Record<string, any> }      // a document's key → its messages
export interface TalkAsk { small(): SmallStore }

export function talkKept(ask: TalkAsk) {
  var KEY = "portal.assist", MAXDOC = 30, MAXMSG = 40;
  function store(): Talks { try { var s = JSON.parse(ask.small().getItem(KEY) || "null"); return s && typeof s === "object" && s.docs && typeof s.docs === "object" ? s : { v: 1, docs: {} }; } catch (e) { return { v: 1, docs: {} }; } }
  function talkOf(doc: string): Message[] { var l = store().docs[doc]; return Array.isArray(l) ? l.filter(function (m) { return m && (m.who === "me" || m.who === "ai") && (typeof m.text === "string" || m.card); }) : []; }
  function keepTalk(doc: string, list: Message[] | null): void {
    var s = store(); s.v = 1;
    if (list && list.length) s.docs[doc] = list.slice(-MAXMSG); else delete s.docs[doc];
    var ks = Object.keys(s.docs); if (ks.length > MAXDOC) ks.map(function (k) { var l = s.docs[k]; return [k, (l[l.length - 1] || {}).at || ""]; }).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; }).slice(0, ks.length - MAXDOC).forEach(function (x) { delete s.docs[x[0]]; });
    try { if (Object.keys(s.docs).length) ask.small().setItem(KEY, JSON.stringify(s)); else ask.small().removeItem(KEY); } catch (e) {}
  }
  return { store: store, talkOf: talkOf, keepTalk: keepTalk };
}
