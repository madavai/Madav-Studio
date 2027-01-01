# ground-keeping

What this part does: keeps a person's work, on this device and in a drive of their own, and gives it back as it was. It holds seven small pieces today:

- the talk with the assistant, kept per document (`src/assist-talk-kept.ts`);
- the basket of what was collected while reading (`src/collect-read-kept.ts`);
- icons of one's own, with their one cleaner and their limits (`src/icons.ts`);
- which ideas were looked at or put away (`src/ideabox-kept-this-device.ts`);
- two small choices about a data source's sheet (`src/gridsheet-small-choices-kept.ts`);
- a saved copy of all the work in a drive: its parts, what is sent and when, a newer copy of another device, how it stands in words (`src/drive-saved-copy-parts.ts`);
- the one-time move of an old personal dashboard (`src/sendto-old-moved.ts`).

What holds for it:

- **What a person has saved opens the same.** The names things are kept under (`portal.…`), the names of a copy's parts in a drive (`partName`, `hash`) and the form of what is kept under them never change, not by a letter. `test/kept-names.test.ts` holds each, written out.
  A new name or a new form needs a way for what is kept already, and the owner's yes.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, database, network, clock or chance (`test/values-alone.test.ts`, `test/handed-in.test.ts`). A store is handed in as a question, `small()` or `visit()`, and asked each time.
- **A store may be full or refused.** Then asking for it, reading or writing stops with an error, so it is asked inside the very `try` that catches it, never before. Each piece says what it said before and loses nothing it holds (`test/stores.test.ts`).
- Two pieces remember something between two calls: the basket what it read last, the ideas what they read once and which tiles stood at a place. So a page makes one set of each and keeps it.
- What is kept is cleaned as it is read, and never read raw. The cleaner of a piece in the basket and the rule of the ideas stand in other files: they are handed in by name, never brought in.
- A slide asks the ideas at every nudge, and how many calls a nudge makes is held by an older check: a question more there is a call more each time.
- A written time and the reader's own hours of a day are handed in (`SavedCopyAsk`).
- No answer changes without the owner: `test/old/stories.json` holds what the old Studio answered, also with a store that is full or refused.
- Its checks: `node --test "packages/ground-keeping/test/*.test.ts"`
