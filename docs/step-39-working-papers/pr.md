Step 39, move 2 of the part "Counting and data rules" (`docs/plan/039-counting-move-2-of-5.md`, brief `docs/briefs/039-counting-move-2-of-5.md`). Nothing a person sees changes.

## What was built

Eight of the ten rows have moved into `packages/ground-counting`, one of them in part. Each answers through the bridge.

| Row | Out of | What moved | How |
|---|---|---|---|
| 5 | `thennow.js` | Which years and months may be compared, and the two chosen | With the program. Its four names were made clearer by hand and the piece carried once more: below |
| 6 | `timeplay.js` | Which months a frame shows, what each act does | Cut by hand, carried by the program |
| 10 | `views/lib/widgets/beside.js` | Figures of several measures or years side by side | The same |
| 2 | `notice.js` | What counts as a spike or a record, and which period is over | The same |
| 3 | `sortcard.js` | An own order begun, laid and kept | The same |
| 8 | `versions.js` | Rows and columns of two states matched | The same |
| 7 | `versdiff.js` | Two states of a sheet compared | The same |
| 4 | `sources.js`, today's lines 406-515, 600-779, 1388-1446 | Own columns, changes, headings, health: 41 functions and four sentences, as one made set | The same, **in part** |

**Why by hand**, the program's sentences: "KEYS … S0 … SPEEDS is no function" (6), "FORMS … MORE … NAMES is no function" (10), "the stretch begins or ends inside a function or a list" (2, 7), "MOST … P is no function; it reads PORTAL while the script loads" (3), "it uses P of the function it stands in, which nothing outside can reach" (8), "KEEP_MINE … PILED … is no function" (4). As the notes say, it refused the hand-cut pieces at their first carrying, and carried them the second time.

## Rows that stay

- **Row 1** (`ingest.js`, today's lines 1190-1225, `front`), whole, untouched. The program: "the file changed after these lines were read. Find the stretch by what it does". With today's lines I left it, as agreed: nobody asks for `PORTAL.ingest.front`; it adds through `PORTAL.exact.add`, whose switch is live and has not moved; and a cut in `ingest.js` changes the mark of the rules, so every kept source would be worked out anew. With step 48. So `RULED`, `tools/move.mjs` line 28 and `tools/doors.test.mjs` are not touched.
- **Row 9** (`viewer.js`, today's lines 88-161), whole, untouched. The program: "it uses C, DIM, MI, S, isT, kOf, long, name, nm, sevOf of the function it stands in, which nothing outside can reach". They are live: `lay` gives them another value for each source of a downloaded file. With `viewer.js` itself.
- **Row 4, in part**: `perLaid` stays in `sources.js`. It is the only function of the row that writes into the record it is handed. With step 136.
  The program marked the row "(moved, step 39)" without that. **I did not change the row by hand.** It would need, after "(moved, step 39)": ", in part: `perLaid` is left here".

## Is it the same?

- **The TypeScript was made from the old lines by a program that puts the types in.** Printed by the bridge's own builder without types and notes, every function is the old one, statement for statement. What differs: the names of a few parameters whose kind changes, and what is asked of outside (`P.ingest.page.rated` is `ask.rated`).
- **About 3.1 million made-up questions** asked of the old lines and of the new pieces, with empty, negative, very large, odd and other-language values: none answered otherwise. PRCOUNT of them are kept as tests, chosen by breaking the pieces one sign, figure or word at a time.
- **Strict.** `sources.js` was not strict, nor were `sortcard.js`'s neighbours asked for; `notice`, `thennow`, `timeplay`, `versdiff`, `versions`, `sortcard` were, `beside.js` was not. The lines of `sources.js` were asked 1.6 million questions loose and strict, half of them with everything frozen: no answer differs. Nothing that writes into a record has moved.

## The built Studio

- 110 of `main`'s 117 scripts in `site/js/` are the same, byte for byte. Seven differ, because a piece left them and its made script stands before them in the same tag: `shell-notice`, `shell-sources`, `shell-tcards`, `shell-thennow`, `shell-timeplay`, `shell-versions`, `view-lib-kpi`. With them `index.html` and `sw.js`. No other file.
- **No script file is added to the page**: 117 before, 117 now.
- The scripts together are 38 KB larger (0.4%); a downloaded dashboard 10 KB, a downloaded presentation 22 KB: a made script is not shortened, and each brings the bridge's 2 KB.
- **The mark of the rules is `main`'s** (`bdc4594ad6`): no kept source is worked out anew.
- The bridge's list differs by the eight new names and nothing else.

## In a browser, beside `main`

BROWSER

## Older checks that are red, and the line each needs

None was changed. A check that loads one old script by itself is red once a piece has left it, and right when it is handed the made script before it. All were tried with these lines in a copy outside the project: OLDCHECKS

LINES

## The checks

CHECKS

## Shared files

`apps/bridge/src/names.json` and what is made from it, `old-studio/engine/scripts.json`, `slice.py`, `shell.html`, `docs/reference/where-every-file-goes.md`, the built page: written by the programs. `packages/ground-counting/test/old-answers.ts` can now read back a thing that has a field `is` of its own; the answers kept before are read as they were.

## Worth a look

- **The kept answers wrote an odd value as `{ "is": … }`, and a column of one's own has a field `is`**: at first every such column was read back as nothing, on both sides. A break nobody saw showed it. It was mended and all of it asked again.
- **Bare names at the front door** (`name`, `clean`) had made the builder rename words of the bridge in four scripts of step 38. Clear names put them back byte for byte.
- `sortcard.js` had for a moment handed on the whole shared name, and the list called it a script that walks over it. It hands in two functions now.

LIMITS

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01R7sWUNQNjN7GEsr2LUM7kn
