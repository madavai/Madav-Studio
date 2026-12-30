# ground-words

What this part does: words and the look. Every sentence the app says by a rule, in English, French and Spanish, and the company's names, words and colours.
Values in, values out: no screen, no network, no files, no clock.

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses `ground-figures` and no part of a higher tier. It keeps nothing between two calls.
- No word, no order of a table and no shade is another one without the owner: `test/old/` holds what the old Studio said, value by value, and a print of every table.
- An English sentence is also the key its French and Spanish are found by. A sentence changed here is changed there in the same step.
- A list `…_WORDS` or `…_FRAMES` is handed to the app's dictionary by the script that shows its sentences. A word stands in one list alone: a second one takes its place. Of the frames the first that fits is taken, so their order counts.
- What only a place knows (how it writes a figure, a name, a month) is handed in, never asked for.
- Several rules stand a second time in the old folder and change together with these: `basics` in `functions/api/store.js`; `colours`, `terms`, `plural` and `opsBlocks` in `engine/company.py`; `rgba` in `engine/theme.py`.
- Its checks: `node --test "packages/ground-words/test/*.test.ts"`
