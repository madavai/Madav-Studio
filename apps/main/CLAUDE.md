# main

What this part does: it is what a person runs. It puts the packages together and holds no rule of the product itself.

- It uses a package by its name (`@madav-studio/core`), never by a path into its folder.
- `src/index.ts` is run in Node (`npm start`). `src/page.html` and `src/page.ts` are its page in a browser (`npm run build`), `src/page.css` its look.
- The look names values of the House theme, `var(--canvas)`, and writes none of its own. The build puts them beside the page as `theme.css`.
- Its checks: `node --test "apps/main/test/*.test.ts"`, and for the page `node --test tools/build-page.test.mjs tools/theme-sheet.test.mjs`
- A change of the page changes its marks: `node tools/build-page.mjs --write-marks`
