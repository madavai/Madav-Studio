# ground-door

What this part is meant to be: one door for every action, so that a click, a key, Undo and the assistant all change a thing the same way. **There is no door yet, and no action.** Today it holds two pieces that existed, as they were:

- unpacking: the page's block of icons comes packed (gzip, as base64), and this reads it (`src/icons-unpacking.ts`: `unzip`, `gunzip`);
- the trail of changes: what counts as a line, what a line is known by, and which lines stand (`src/shared-trail-changes.ts`: one closed set of rules, `trailLines(most)`).

What holds for it:

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, brings in no other part, and names no page, store, network, clock or chance (`test/values-alone.test.ts`). Nothing is handed in but how many lines are kept, and nothing is remembered between two questions.

Unpacking:

- **The browser's own reader first, where it has both `DecompressionStream` and `Response`; `gunzip` else.** Which of the two is asked at each call, never as the script loads. These, `Blob`, `TextDecoder` and `atob` take bytes and give bytes: they are named in the piece.
- `gunzip` is offered to others as `PORTAL.icons.gunzip`, hung by `icons.js` as it loads. So its made script stands right before `icons.js`, wherever that goes, a downloaded presentation included.
- What it says of bytes it cannot read never changes: "not gzip", "bad code", "bad block".
- An old fault, carried: bytes that break off may be read for ever. `test/unpacking.test.ts` ends such a reading from outside.

The trail:

- **What is kept today reads the same tomorrow, letter by letter**: `portal.trail` in the browser's small store; a line's `at`, `what`, `page`, `who` and its `id` (a `t`, the mark in base 36, the length in base 36); 200 lines. `test/trail.test.ts` has marks written out.
- `known` writes the mark into the line it is given and gives that very line back. The store everyone shares is handed it by name (`packages/ground-keeping`, `shared-store.ts`).
- `kept` is for what this browser kept (the lines as they lie), `clean` for two tabs (each once, the newest first). They say different things, and are carried so.
- **When a line is written is the page's** (`old-studio/templates/shell/shared.js`, "what was changed here"): `wrote` with its three rules (160 letters, one line a minute, the new line's form), `trailDrop`, the small store, the tabs, what waits to be sent.
  A nudge of a slide asks `wrote` once: a rule asked there is one call more at every nudge. `test/the-page-half.test.ts` runs those very lines in a box beside the lines as they stood (`test/old/`).
- Its checks: `node --test "packages/ground-door/test/*.test.ts"`, and with the page's real scripts `apps/bridge/test/icons-unpacked.test.ts`.
