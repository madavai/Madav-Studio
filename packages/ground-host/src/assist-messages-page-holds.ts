// What a page that holds the app may say to it, and what it is told back. A door from outside: it says which message is believed, what is read out of one, and what each answer
// says. It hears nothing and sends nothing: the page does (old-studio/templates/assist.js, "the page that holds the app"), and asks here at each step, in the order below.
//   listed(origin)        whether a message of this origin is heard at all: the company's settings name it, letter for letter
//   spoken(data)          whether what a listed page sent is meant for the app: an object whose type is "portal.assist". Asked second: what an origin that is not listed sent is never opened
//   idOf(m)               the mark the page gave its message, 40 letters at most; it goes back with the answer
//   named(m)              who the page says it is, 40 letters at most, and whether it answers the questions asked in the panel
//   wanted(m)             which data set is asked for, and how many of its rows: 1 to 200, 50 where none is said
//   nothing(m) ... open() what each answer says, and ready(), what is said first
//   mark(o, id)           the type on everything that is sent, and the id where there is one. It writes into what it is handed
// Handed in by name: the origins the company's settings list, and how a text is cleaned to one line of n letters (ground-values).
import type { Raw } from '@madav-studio/ground-figures';

export type Message = Record<string, Raw>;
export type Told = { type?: string; op: Raw; id?: string; ok?: boolean; v?: number; ops?: string[]; why?: string; result?: Raw };

export function hostMessages(ask: { hosts: readonly unknown[]; one: (v: unknown, n: number) => string }) {
  var hosts = ask.hosts, one = ask.one, KIND = "portal.assist";

  function listed(origin: unknown): boolean { return hosts.indexOf(origin) >= 0; }
  function spoken(data: Raw): boolean { return !(!data || typeof data !== "object" || data.type !== KIND); }

  function idOf(m: Message): string { return one(m.id, 40); }
  function named(m: Message): { name: string; answers: boolean } { return { name: one(m.name, 40) || "Madav.ai", answers: !!m.answers }; }
  function wanted(m: Message): { id: string; rows: number } { return { id: one(m.source, 12), rows: Math.max(1, Math.min(200, Math.round(+m.rows) || 50)) }; }

  function nothing(m: Message): Told { return { op: m.op, ok: false, why: "Nothing can be drawn or read in this copy of the portal." }; }
  function hello(): Told { return { op: "hello", ok: true, v: 1, ops: ["read", "sources", "source", "draw", "open"] }; }
  function read(r: Raw): Told { return { op: "read", ok: true, result: r }; }
  function sources(r: Raw): Told { return { op: "sources", ok: true, result: r }; }
  function source(r: Raw): Told { return { op: "source", ok: !!r, result: r || null }; }
  function draw(r: Raw): Told { return { op: "draw", ok: !!r.made, result: r }; }
  function open(): Told { return { op: "open", ok: true }; }
  function ready(): Told { return { type: KIND, op: "ready", v: 1 }; }
  function mark(o: Message | Told, id: string): void { o.type = KIND; if (id) o.id = id; }

  return { listed: listed, spoken: spoken, idOf: idOf, named: named, wanted: wanted, nothing: nothing, hello: hello, read: read, sources: sources, source: source, draw: draw, open: open, ready: ready, mark: mark };
}
