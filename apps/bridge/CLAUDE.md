# bridge

What this part does: it hangs what a moved part offers on the old Studio's shared name, under the names it had, so the scripts that have not moved find it as before. It is temporary, and is taken away when the last part has moved.

- It holds no function of the Studio, and nothing new is written against it: only the carrying.
- `src/index.ts` is the only code outside `old-studio/` that writes the old shared name. A moved part never reads or writes it.
- `src/names.json` is the list of what existed. It is made by `node tools/bridge.mjs --write`, never by hand.
- `src/carried/<old path>.ts` says what one old script's names are now: `export const names = { ... }`, each key an old name written out,
  each value brought in from the moved part by its name (`@madav-studio/ground-…`), which also stands in `package.json` here.
- A name the list marks `where` is hung only where the name it hangs under stands, as its old script did. Every other name fails loudly when its home is missing.
- The build makes each carried file into the script that stands where the old one stood: `old-studio/templates/<old path>.js`.
- Every made script is strict inside its own function, and goes into every downloaded file that carries a script asking for it (`tools/bridge-held.mjs`).
- Every made script is written in the older words, so that the old page builder shortens it (`tools/bridge-older.mjs`). What stands in `src/index.ts` stands in all of them: a counted loop, nothing spread out.
- How a step of the move uses it: `docs/reference/how-the-move-goes.md`, "How a part is put on the bridge".
- Its checks: `node --test "apps/bridge/test/*.test.ts"`, `node --test tools/bridge.test.mjs tools/bridge-moves.test.mjs tools/bridge-held.test.mjs` and `node tools/bridge.mjs --check`
