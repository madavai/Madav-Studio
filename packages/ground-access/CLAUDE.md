# ground-access

What this part does: says who may see and who may change. Today it holds the page's half, and only what can be worked out from values (`src/shared-who-reads.ts`, offered as one object, `whoReads`):

- whether the roles go by the company's groups (`byGroups`), and the role until the sign-in is known (`until`);
- what an answer says: the store's (`storeSaid`), the sign-in's own (`signInSaid`);
- a mark written in letters (`letters`), and the role by the two lists of marks (`byLists`);
- whose offline copies are cleared: another person's (`another`), and only the app's own (`offline`);
- what the page tells whoever asks who reads (`told`).

What holds for it:

- **The page's rule is a convenience. The store's is the lock.** A viewer still receives the page with its data; what nobody may do without being an editor is refused by the store (`old-studio/functions/api/store.js`, `roleOf` and `maySave`).
  A rule changed here changes which tools are shown, never what is allowed.
- **No rule becomes looser, and none is skipped.** Where an answer is missing, wrong in kind, late or broken, the role stays what it was. Each refusal has a test of its own, by number (`test/refusals.test.ts`); a change of one needs the owner's yes.
- The store and the assistant have rules of their own (`roleOf` and `editor` in `store.js`, `editor` in `assist.js`), and they do not all say the same. They are not made one here: that is a later stage.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, database, network, clock or chance (`test/values-alone.test.ts`). Nothing is handed in: every function takes values and gives one back, and remembers nothing.
- **Who is asked, when, how long is waited and what is painted are the old lines** (`old-studio/templates/shell/shared.js`, "who is reading"):
  the block `ro-data`, the order in which it is asked whether to ask at all, both addresses, the 1,200 ms, every writing of the role, `portal.signed`.
  They stay until the shell moves. `test/the-page-half.test.ts` runs those very lines in a box and holds them beside the lines as they stood before (`test/old/shared-who-reads.js`), each asking at its turn.
- **`viewer()` stays there, a declared function.** It is asked while the page is put together, before its lines have run, and by 66 lines of the shell.
- The words never change, not by a letter: `editor`, `viewer`, `groups`, the fields of the block (`on`, `by`, `others`, `editors`, `viewers`) and of the answers (`ok`, `you`, `role`, `email`), and the names that begin `portal-`.
- A mark is the SHA-256 of an address in small letters with no blank round it. An address is never kept, and a test's addresses end in `example.com`.
- Rights per document, folder or team are not built.
- Its checks: `node --test "packages/ground-access/test/*.test.ts"`
