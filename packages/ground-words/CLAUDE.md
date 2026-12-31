# ground-words

What this part does: words and the look. The app's one list of words in English, French and Spanish, how a text is said by it, every sentence the app says by a rule, and the company's names, words and colours.
Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses `ground-figures` and no part of a higher tier. It keeps nothing between two calls, but for a speaker (`src/speak.ts`): it holds the list for whoever made it.
- No word, no order of a table and no shade is another one without the owner: `test/old/` holds what the old Studio said, value by value, and a print of every table.
- A new text of the interface is added to `src/languages.ts`, or to the list of the part of the app that shows it.
- `src/languages.ts` holds the frames too, and a frame of a scale with its place on the page: a place is named by its style names, so whoever changes one looks here.
- An English sentence is also the key its French and Spanish are found by. A sentence changed here is changed there in the same step.
- A list `…_WORDS` or `…_FRAMES` is handed to the app's dictionary by the script that shows its sentences. A word stands in one list alone: a second one takes its place. Of the frames the first that fits is taken, so their order counts.
- What a sheet says stands in `src/cells-sentences.ts`, in English: the sheet's rules (`ground-sheet`) are handed it by the old script. Its French and Spanish stand in the app's list.
- What only a place knows (how it writes a figure, a name, a month) is handed in, never asked for.
- Several rules stand a second time in the old folder and change together with these: `basics` in `functions/api/store.js`; `colours`, `terms`, `plural` and `opsBlocks` in `engine/company.py`; `rgba` in `engine/theme.py`.
- Its checks: `node --test "packages/ground-words/test/*.test.ts"`
