# ground-host

What this part is meant to be: the Studio living inside another product, which signs the person in, asks it to do things and hears what was done. **There is no host's door yet.** Today it holds one piece that existed, as it was:

- the messages of a page that holds the app: which one is believed, what is read out of it, and what it is told back (`src/assist-messages-page-holds.ts`: one closed set of rules, `hostMessages({ hosts, one })`).

What holds for it:

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, brings in no other part (only types), and names no page, store, network, clock or chance (`test/values-alone.test.ts`).
- Handed in by name: the list of origins the company's settings name, the very list, and `one`, how a text is cleaned to one line of n letters (`packages/ground-values`). Nothing is remembered between two questions.

**It is a safety door.** What it believes and refuses never changes by the way:

- `listed` is asked first, of the origin alone. Only then `spoken`, of what was sent. Never make one question of the two: what a stranger sent would be opened before the stranger is refused.
- An origin is compared letter for letter. No likeness, no capital letters, no slash at the end.
- Believed is an object, a list too, whose `type` is `portal.assist`. Everything else is passed over without a word.

What a holding page was written against, so it never changes by a letter (`test/messages.test.ts`):

- the type `portal.assist`; the ops `ready`, `hello`, `read`, `sources`, `source`, `draw`, `open`, `answer`, `ask`; the names `op`, `id`, `ok`, `v`, `ops`, `why`, `result`, `name`, `answers`, `rows`, `description`, and the order they are sent in;
- an id of 40 letters, a name of 40 or "Madav.ai", a data set's id of 12, its rows 1 to 200 or 50; the sentence "Nothing can be drawn or read in this copy of the portal.".

What is the page's, and stands in `old-studio/templates/assist.js`, "the page that holds the app":

- hearing, as the script loads; whether this copy can draw; asking the shell; who answers the panel's questions; who waits for an answer; every send, to the window that asked and at its own origin, never to `"*"`.
- `test/the-page-half.test.ts` runs those very lines in a box beside the lines as they stood (`test/old/`).
- `PORTAL.assist.hello` and `PORTAL.assist.hosts` are held by `apps/bridge/test/a-page-that-holds-the-app.test.ts`, with the page's real scripts.

Old faults, carried. Each is held by a test that turns red when it is mended:

- an answer whose id is a name every object knows (`constructor`, `__proto__`) finds something and calls it;
- a file (a Blob) of that type counts as a message; rows that are no figure at all stop the message with an error;
- a second listed page that greets and does not say that it answers is asked the person's question all the same.

Its checks: `node --test "packages/ground-host/test/*.test.ts"`. What the door does in a browser: the walk's block "piece 9, a place for Madav.ai" (`old-studio/tools/check-served.js`). How it was proved: `docs/reference/notes/ground-host.md`.
