# main

What this part does: it is what a person runs. It puts the packages together and holds no rule of the product itself.

- It uses a package by its name (`@madav-studio/core`), never by a path into its folder.
- `src/index.ts` is run in Node (`npm start`). `src/page.html` and `src/page.ts` are its page in a browser (`npm run build`).
- Its checks: `node --test "apps/main/test/*.test.ts"`, and for the page `node --test tools/build-page.test.mjs`
- A change of the page changes its marks: `node tools/build-page.mjs --write-marks`
