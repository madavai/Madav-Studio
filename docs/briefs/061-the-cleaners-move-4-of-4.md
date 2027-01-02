Step 61: The cleaners: move 4 of 4

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKw66hDGnuRizbE6cY` (the seventh). You report there, and ask there.
- Branch: `claude/step-61-the-cleaners-move-4-of-4`, your ONLY branch. Pull request: "Step 61: The cleaners: move 4 of 4", with its row in brackets where the step comes in parts: "(row 2)".
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged (`tools/one-step.mjs`).
  The step comes in two pull requests (below): you build the first alone. A NEW worker builds the second on the same name ending in `-2`. Each reads this brief and the notes before it.
- Your start names the step as "step 61", this branch, the tag `worker`, the model and the effort: a start without one of them is refused.
- Model: `claude-fable-5-2` at `medium` (section 7 says why).
- Step 61 waits for step 60. Never two workers build in `packages/ground-values` at once: if step 60, or a part of step 59, is not merged on `main` when you read this, stop and say so.
- Written on 2 January 2027, on `main` at `8077d76`. Every number here is of that hour, each with the command that gave it or the page it was read from: look again after you merge `main`.
- Row 2 of the step is put right by the coordinator, after this brief was drafted (today's lines of its three stretches). Where this brief says "the row says", go by the row as it stands when you start; today's lines stand below for both rows.

## 1. Why

It builds step 61, `docs/plan/061-the-cleaners-move-4-of-4.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-values.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`. Read first and twice: `ground-values.md` (what the workers of steps 58, 59 and 60 left for you), `the-bridge.md`, and in `ground-figures.md` how the rounding left `canvas/model.js` (step 30).
Then the part's own `packages/ground-values/CLAUDE.md`, and `old-studio/docs/canvas-contract.md` if it stands: the contract of every field.
**This is the heart of the part: the one cleaner of everything kept on a slide and on a theme's page.** Whatever this browser kept, the shared store sends or a file holds goes through it before it is drawn, at every opening and at every nudge.
A cleaner that lets one thing more through opens a door; one that keeps one thing less loses a person's work the next time it is opened. Where you are not sure, the stretch stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. A slide, a theme's cover, main page and closing, a presentation opened from a file, a downloaded presentation and a downloaded dashboard hold the same things, with the same looks, in the same places.
- In his status report, the step is done or done in part, with the rows that stay named.
- Nothing he must be told before a merge: neither row changes the mark of the rules or the print of the code. If your build changes either, that is a fault: stop and tell the coordinator.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-values`, "Values and their cleaners", which stands. Each piece is a file of its `src/`, offered through `src/index.ts`, its front door.
The ground may use other parts of the ground only. `ground-values` brings in the types of `ground-figures` and nothing else. Every object part (media, shape, typography, appearance, text, chart) is above it.
So what a cleaner needs of them is handed in by the old line (`ask`), by name, and asked when the rule runs. Never hand in the shared name whole.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand (a row cut by hand has its rows there by hand, as step 58 had).

1. **Use the program to look**, as "A move with the program" says: `node tools/move.mjs 61 --dry`. What it said today, and it changed no file (`git status`):
   - With the rows as they stood: "5 refused, 0 to do". It would cut lines 1013-1036 of `canvas/objects.js` into `canvas/objects.for-object-typography.js` and lines 387-489 into `canvas/objects.for-object-media.js`,
     write the doors of `canvas/renderer.js` and `canvas/guides.js` anew, and change `parts.txt` and `engine/scripts.json`. Of both it says: "it can be cut, and not be carried by the program as it stands".
   - Refused: `canvas/objects.js`, lines 549-1011: "HEADS is no function … IC … NUMS … PI … S4 … SHAPES … STARS … something in it is done while the script loads". Both stretches of `canvas/model.js`: "the file changed after these lines were read".
     And each row itself: "canvas/objects.for-object-shape.js is cut out of it first (row 1)", "canvas/model.for-object-appearance.js, canvas/model.for-object-text.js is cut out of it first (row 2)".
   - With row 2 put right (today's lines), the two stretches of `model.js` are read and refused for what they hold: "WORD_PT is no function", "BEVELS is no function … DASHES … FX_PRESETS … F_COL … F_ON … HEAD_Z … LIGHTS … MATERIALS … PATTERNS …". Still "5 refused, 0 to do".
   - **So both rows go by hand**, as row 6 of step 58 went: the cut, `node tools/bridge.mjs --write`, and the rows of `where-every-file-goes.md`.
     **Never run the program without `--dry` on this step**: it would cut the two stretches of `objects.js` out for real, and a row put right later is read as the WHOLE old file.
   - `--dry` can say 0 refused where the real run refuses. Do not plan on its word.
   You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included. Keep `var` and the old order.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it. `the-bridge.md` says what keeps a made script long.
2. **A stretch of another part stays where it is.** The rows say "first cut out, each into a file of its own in the old folder, for a later step". Steps 41, 42 and 48 left such stretches in the old file and took their own lines out: what is left of the old file is the other parts'.
   The coordinator's advice, yours to weigh: do the same. Three of the five stretches cannot be cut by the program; the two it can cut gain nothing by it, and one of them holds the rule of a web design in a locked frame (`htmlRule`), a door of its own.
   If your plan wants a stretch cut out, say why, and wait for the coordinator's word.
3. **Tests of the part** in `packages/ground-values/test/`, which fail without the piece: for every piece, the old answers. `test/values-alone.test.ts` stays unchanged in what it refuses.
   Compare the new piece with the old one on many values before the old one is taken away, and keep those cases as tests: empty, `null`, a list where a group is expected, a figure as words, `NaN` and the two endless figures, a very long text,
   a key named `__proto__` or `constructor`, a control sign, letters of every script and a sign outside the first plane, a value nested deeper than the cleaner goes, one thing more than its limit holds. **A thing cleaned once more stays as it is**: hold that for every cleaner.
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count.
   Run the breaks against the tests as they are written, never against the pool they were chosen from, and lay one fault in as a control first. **Break every limit by one** and every letter of a pattern. A list of names is broken name by name, whatever its length.
   A break that never ends is no question kept: write that question by hand (`ground-values.md`). Run old and new on the whole corpus of `old-studio/tools/check-canvas.mjs` (its hostile documents and those drawn at random) too.
4. **The part's own `CLAUDE.md`** (60 lines at most; 44 today, `wc -l`): a line for each new piece, and under "What never changes" its limits and forms (below); nothing a reader sees in the code. If it would pass 60, say so in your plan.
5. **The notes for the next worker** (decision 77): add a chapter of your own at the end of `docs/reference/notes/ground-values.md`. Only what is new beside the other notes:
   which refusals you met and how each was answered, what is handed in and by whom, which old checks needed what, what the worker of the second pull request and the movers of the object parts must know, the time it took.
   Hand the program its name with `--also` where you use it. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

The step has two rows, the rest of two old files: about 446 and about 302 old lines. **Both rows were laid against their files on this checkout** (`wc -l`, `awk` with the door left out, `grep -n`).
The history of the checkout this brief was drafted on begins on 31 December; neither file has changed since (`git log --follow`). No file `*.for-*.js` of either stands (`find old-studio/templates -name '*.for-*'`: three files, none of them).
Not one line of either row was moved by an earlier step, but the rounding (step 30). Lines are counted as the plan counts them: without the file's door (`objects.js` 17 lines, `model.js` 9). You do not change the plan: the coordinator puts the rows right.
Both files are parts of one joined script, `canvas.js` (20 parts, `old-studio/templates/canvas/parts.txt`): ONE closed function, strict, opened in `model.js` (line 76) and hung as `PORTAL.canvas` in `canvas/guides.js`. Every part sees every other part's names.
The script `shell-canvas` has `data-part` and is handed to every downloaded file (`"handed": 100` in `old-studio/engine/scripts.json`): every downloaded dashboard and presentation carries it. It is read before the first screen.

- **Row 2, `canvas/model.js`, the rest of the file: the lists and the small cleaners. It goes first.** (578 lines, door 9, 569 without it.) The row's three stretches of other parts are stale by 18 lines, the rounding's. Today:
  - Appearance: lines 201-329 (from `var WARPS = F_ONE.warp;` to the end of `FX_PRESETS`) and 426-470 (the note "ONE DRAWING OF A BOX'S LOOK" to the closing brace of `boxStyle`). Text: lines 472-564 (from `var WORD_PT = 400;` to the closing brace of `marksOf`).
  - The rest, yours: lines 1-200, 330-425, and the last five (565-569). About 302 lines, 75 of them the head's notes.
    82-200: where each kind may stand (`THEME`, `KINDS`, `MO_K`), `LIMITS`, `TOKENS`, `HEX`, `PAGE_INKS`, `PRESETS`, `LINES`, `ENDS`, `FORMS`, `BENDS`, `WAYS`, `joins`, `joinOf`, `bendOf`, `ROLES`, the patterns (`FONT`, `ID`, `TO`, `SP`, `IC_NAME`, `FOOT`, `SRC`, `STAMP`, `MOVE`, `SLIDE`),
    `stepView`, the steps' lists, `enterCan`, `enterClean`, the `ON_` lists, `F_NUM`, `F_ONE`.
    330-425: `SIZES`, `FACES`, `TILE`, `TILES`, `isObj`, `r2`, `num`, `whole`, `on`, `words`, `line`, `colour`, `font`, `stops`, `fmt` (347-400), `lookRead`, `lookWrite`.
  - **What stays**: lines 76-79 (the closed function opens, `"use strict"`, `G`, and `G.PORTAL = G.PORTAL || {}`, which sets something while the script loads); lines 566-569, the three thin lines to the rounding (`fixed`, `int`, `n`).
  - **It is a safety door.** `fmt` decides what of a format somebody kept or sent reaches a style; `colour` lets a name of its list or six hex letters through; `font` lets no quote, bracket, colon or semicolon through (`FONT`);
    `SRC` lets a picture through only as data of four kinds; `ID`, `TO`, `STAMP`, `SLIDE`, `MOVE` say what a name may be.
    Not one letter of a pattern, one name of a list or one limit more or less. Write each pattern and each list out in a test: each name taken off, and a name that acts put on, turns it red. Give a name that may not pass a value that may.
  - **Two halves that ask each other.** `fmt` asks the appearance stretch: `fxOne`, `stopsOf`, `lstops`, `dash`, and the lists `PAT_K`, `TEXTURES`, `TFX`; `fmt`, `lookRead` and `lookWrite` read `F_ON` and `F_COL`, which stand on line 293, inside that stretch.
    The appearance stretch asks yours: `F_ONE`, `HEX`, `colour`, `font`, `isObj`, `line`, `num`, `whole`. The text stretch asks `F_NUM`, `F_ONE`, `LIMITS`, `ROLES`, `colour`, `font`, `isObj`, `num`, `r2`, `whole`, `words` (found by a search of names, line by line; confirm by the compiler).
    Untie it as `ground-values.md` says ("Two halves that ask each other, with no call more"): the old line hands over one object and fills it later; the piece says `ask.fxOne(…)` and calls the very function. It holds because neither side asks the other while it is made.
    `F_ON` and `F_COL` are a question for the coordinator, the recommended answer first: they are the format's own lists (what a format keeps), so they go with `fmt`, and the old line keeps the two names for the stretch that stays.
  - `PRESETS` is an empty list on line 125 and is filled while the script loads by line 618 of `objects.js` (the gallery of shapes, which stays). One list, made once, the same object on both sides.
  - `stepView` (166-170) asks the page: `PORTAL.sviews.take`, when it runs. It stays, or the question is handed in. `lookWrite` copies by `JSON`. No clock and no chance stands in the rest (`grep -n` for `Date`, `Math.random`, `document`, `localStorage`: none).
  - **A set made by a line is not there before that line.** Every other part of the canvas reads these names (their doors: `guides.js` 72 names, `objects.js` 67, `files.js` 21, `slides.js` 20, and twelve more). Take the set right after line 79, each name once, as the script is read.
  - What never changes: every figure of `LIMITS` (`objs` 80, `pobjs` 240, `fobjs` 600, `paras` 60, `chars` 2000, `charsTheme` 600, `words` 600, `rows` 60, `cols` 12, `cell` 600, `long` 32767, `logos` 8, `pics` 8, and the rest of its line),
    every pair of `F_NUM`, every list of `F_ONE`, `SITE_MAX` 24, `PART_N` 20, the eight tokens, the nine page inks.
  - Older checks that read the text of `canvas/model.js` (`grep -rnE 'canvas/model\.js|"model\.js"' old-studio/tests old-studio/tools`): `tests/test_blocks.py` 53, `test_enter.py` 31 and 36, `test_matter.py` 29 to 31, `test_motion.py` 99,
    `test_core_engine.py` 125 and 126 (`boxStyle`, `lookRead` and `lookWrite` made once, in this file) and 336 to 340 (`KINDS`). `test_figs.py` 31 reads a line of the text stretch, which stays. `tools/check-figures.mjs` 48 reads the order of the parts.
- **Row 1, `canvas/objects.js`, the rest of the file: the cleaner of each thing and of a whole document. The second pull request.** (1,053 lines, door 17, 1,036 without it.) The row's lines are right as they stand:
  - Media: 387-489 (`htmlRule`, `htmlDoc`, `htmlFrame`, `htmlStill`, `htmlStillEl`). Shape: 549-1011 (the galleries, the outlines, the sites). Typography: 1013-1036 (`faceKind`, `standIn`, `face`, `faceHas`).
  - The rest, yours: lines 1-386 and 490-548, about 446 lines. 1-386: `FTAGS`, `SHADED`, `freeBoth`, `logoOwn`, `one` (31-214, each thing by its kind), `spotClean`, `objs`, `onOf`, `BUTTON_GO`, `buttonGo`, `RINGS`, `unringed`, `canvasOf`, `groundOf`, `moveOf`, `look`, `themeOf`, `ownOf`.
    490-548: `groundOwn`, `PFK`, `pfWord`, `pageFilt`, `slidesOf`, `clean`, `newId`, `newStep`, `layFirst`, `obj`.
  - **It is a safety door, the widest of the move.** `clean(doc, "theme")` and `clean(doc, "slide")` decide what of a kept, sent or read document is drawn: an unknown field or kind is dropped, a value out of range brought into it, a thing that cannot be read left out.
    What it lets through stays exactly as today, proved on hostile input, in a real browser: nothing acts.
  - **The store holds a strict copy** for a theme: `canvas` in `old-studio/functions/api/store.js` (line 912). `old-studio/tools/check-store.mjs` (lines 253 to 275) runs the store and the page on one corpus, that of `tools/check-canvas.mjs`, and wants one answer.
    It is no one text, as the emblem's rule is: two writings, one answer. The store's copy stays (step 148). Run that check as it stands, and say its count.
  - **It is no cleaner alone: it asks the page at about twenty lines**, each when it runs, each only if the home is there: `PORTAL.filelook` (30), `motion` (65, 158, 261), `recipes` (69, 262), `blocks` (99, 163), `living` (111), `icons` (121), `callouts` (141), `thenNow` (142),
    `timePlay` (143), `matter` (144), `camera` (184), `stepTime` (186), `forks` and `figs` (187, 193), `looks` (531). And chance: `newId` and `newStep` (539, 540, `Math.random`), asked by `obj` (547). `values-alone.test.ts` refuses the page and chance.
    Most of those homes are read after the canvas, so none can be taken once as the script is read. Say in your plan, function by function, what moves, what stays and what is handed in. Expect the row to move in part.
  - **It asks parts above it**, through the closed function: `table` (126), `chartPlain` (100, 138, 166: the part's own since step 58), `LFORMS` (129), `unfilled` (252, 255), `appears` and `stepsHid` (245), `partClean` (58, 248), `WIN_K`, `winClean`, `winMove` (211), `tailOf` (97),
    `htmlRule` (89), `gradOf` (338, 494), `HEAD_Z` (104), `WORD_PT` (44), `paras` (109, 111), `webOf` (62), and about fifty names of row 2. The shape stretch asks back `one` and `FTAGS`. All are handed in by the old line, filled once every part is read.
  - `unringed` remembers (`RINGS_AS`, line 301): made once. `logoOwn` (line 30) asks `PORTAL.filelook.logoSrc`, the logo's cleaner of step 59: the name stays where it hangs.
  - Older checks that read the text of `canvas/objects.js` for a line of yours (`grep -rnE 'objects\.js' old-studio/tests old-studio/tools`): `tests/test_forks.py` 33 to 35, `test_steptime.py` 29 to 32, `test_scrolly.py` 35, `test_blocks.py` 51 and 52, `test_callouts.py` 39, `test_remark.py` 36,
    `test_frd.py` 34, `test_motion.py` 46 to 49 and 68 to 70, `test_looks.py` 39 to 41, `test_recipes.py` 39 and 40, `test_stepby.py` 34. `test_frame.py` 83 holds what must NOT be in the file: it would hold less.
    `test_presets.py` 38 to 40 and `test_ownforms.py` 35 and 36 read lines of the shape stretch, which stays.
- **Where the pieces stand.** The made script `canvas-model-rounding.js` stands right before the canvas, in its own tag (`shell-cutcanvasmodelrounding`, with `data-part`, `"handed": 99`):
  every downloaded file carries it, and the canvas takes a cleaner of this part from it already (`chartCleaner`, step 58).
  Every check program that loads the canvas loads it since step 58 (`tools/check-canvas.mjs` line 16, `tools/sourcekit.mjs` lines 12 and 13). Join it: no `cut` name, no script file, no thin line. Say in your plan if you see a reason for another home.
  The note in `packages/ground-values/CLAUDE.md` holds: "The canvas cleans a slide at every nudge: its two rules are taken once, as the canvas is read, and nothing may be put round them."
- **The mark of the rules and the print of the code: neither changes.** `canvas/model.js` and `canvas/objects.js` are none of the ten names of the mark (`RULED` in `old-studio/engine/build/portal.py`, line 22),
  and the canvas stands in neither tag the print is made of (`view-lib-kpi`, `shell-exact`).
  On `main`: the mark `1989094b2e` (`grep -o 'RULES: "[0-9a-f]*"' old-studio/site/index.html`), the print `1a8281d1cc` (`grep -o 'view-lib-kpi\.[0-9a-f]*'`), `shell-exact.e5c16dc62f`. Say `main`'s and yours, with the command: they are the same, byte for byte.
  **The trap**: `formula.js` and `cells.js` are parts of the same joined script and ARE names of the mark. So is the made script `cells-table-rules.js`, which brings this part in through `ground-sheet`. Change no letter of the two old files.
  Change no file of the part that a made script under the mark holds (`src/cells-cleaners.ts` above all), and see that no new file of yours is drawn into one: the mark is taken over the text with its notes (`ground-values.md`). No piece may join a script under the mark or in the two tags.
- **The page's 119 script files of a ceiling of 120** (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`). This step adds none. If your move would add ANY script file, stop and ask before you carry.
- **The helpers are counted**: 92 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`). Say the count of them and of thin lines, before and after. My reading: no new `cut` name and no thin line.
- **Where each made script stands**: the order of every existing script and of the 20 parts stays exactly as it is. Right after each cut, before any check: the compiler's look for missing names, beside `main`'s (`ground-words.md` says how).
  **Look at the name you take the set into**: `grep -c "\bNAME\b"` over all parts of the canvas first; they share one function, and a second `var` of one name replaces the first without a word. A cleaner stands in a closed function of its own (`ground-values.md`).
  The new files' names are proposals (`objects.ts`, `model.ts`): choose as the part names its files, and look for a maker's name in all parts and in the old folder before you choose it.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. `RINGS`, `SHADED` and `PAGE_INKS` hold or name colours: say in your plan how each is written, or that it stays. Where a test needs one, make it from its number.
- **Since step 310 every made script is written in older words and shortened** (`the-bridge.md`). A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at 6,366.30 KB by the coordinator's count. Measure `main` yourself, and say what `main` and your branch measure.
  A moved piece weighs about what it weighed, and no new made script is needed. **Before your build is 3 KB over `main`'s, stop and tell the coordinator.** Never change the limit.
- **One nudge of a slide** counts 29,773 calls on a quiet `main`, of a ceiling of 30,000, and its Undo 28,388; a scroll through data counts 83,392 (`tests/test_budgets.py`; the coordinator's counts). **These two rows are what a nudge runs**: `clean`, `one`, `fmt`, `num`, `colour`, `isObj`.
  A question handed in is a call each time it is asked, and so is a thin line or a function put round another. Take each name once as the script is read; hand a function in as itself.
  Measure BEFORE you push a carried script, quiet, `main` beside yours (the notes say how, in ten seconds). **Not one call more on a nudge, on Undo or on a scroll than `main`'s**: if any is more, stop and tell the coordinator.
- **A downloaded file carries after your move exactly what it carried before**: the canvas and its made script go the same way as today. If the program or the bridge wants to add more to either file, stop and tell the coordinator the bytes.
  Open a downloaded dashboard and a downloaded presentation yourself: a slide with a table, a chart, a picture and a shape with words; a tile with its look.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
the row of your pull request, with its risk; function by function whole, in part, stays, and why, with today's lines and the step the rest goes with; for each piece what is handed in and by whom, and that no rule pays a call more;
which made script carries it, where it stands, and that it adds no script file and no `cut` name; that neither the mark of the rules nor the print of the code changes, and how that is shown;
how the page's cleaner stays one answer with the store's; the limits, lists and patterns that never change, with a kept test for each; that each downloaded file carries after exactly what it carried before;
which older checks you expect to need a line, grouped by kind; and what your move adds before the first screen, to one nudge of a slide, to Undo and to a scroll.
**The coordinator's advice, yours to weigh: two pull requests, one after the other** (never two workers in one part).
The first, yours: row 2 (`canvas/model.js`, about 227 lines of code). The lists and the small cleaners stand under everything else, and row 1 asks about fifty of their names: once they have moved, row 1 brings them in and is handed far less.
The second, a new worker's on `-2`: row 1 (`canvas/objects.js`, about 446 lines), the cleaner of a thing and of a whole document, with its twin in the store and the page's homes it asks; its reviewer reads nothing else.
One pull request is right only if row 1 stays whole, with its reason. Neither changes a mark or the print, so neither waits for a move that does.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and nothing a person kept is read otherwise, written in another form or found no longer.
- **Cleaned by one build beside the other, letter by letter, in a real browser.** The same address for both builds, and only the files behind it exchanged; what each cleaner gives is written out as text (`JSON.stringify`) on both and compared. For each kind:
  - a slide of one's own with every kind of thing (a shape, a line joined to two shapes, a text with roles and runs, a picture, an icon, a table, a chart, a living block, a controller, a web design, a group, a window), each with a full format, effects and steps; nudged, undone, loaded again;
  - a theme's cover, main page and closing: the house's rings taken away and kept, a ground of its own, a gradient, a logo given; kept in Settings, sent to the store and read back (`node tools/check-store.mjs`, as it stands): one answer;
  - a presentation read from a file (600 things and a 601st, a table of 60 rows and 12 columns and one more, a long cell), a backup restored, a copy continued from a drive;
  - what must not come through: a field nobody knows, a kind nobody knows, an id with a tag in it, a fill that is an address, a font with a quote or a bracket, a picture that is no data of the four kinds, a web address that is a script, a thing nested in itself;
  - a dashboard's tile with a look (`fx`) written by a panel and read back (`lookRead`, `lookWrite`), in the app and in a downloaded dashboard; a downloaded presentation played through its steps;
  - kept by `main`'s build and opened by yours, and kept by yours and opened by `main`'s: the same things, the same looks, the same words.
  - Say in the pull request what was cleaned, by which build, and that the two texts are the same. Read what is kept after the act, not only the count; print how many a reading found. A case you could not try is named as not tried.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that reads the old file's text for a moved line turns red; one that loads the canvas loads its made script already;
  one that stays green can hold less (the notes say how to find those: note every opening of your old files by a check, then look at each reader by eye, and show it what it forbids, laid into the moved lines, in the check's own planted form).
  A check that reads the old file with its notes needs the part's own file beside the made script, for the builder drops every note (`ground-values.md`).
  The checks named under each row above were found by `grep` over `old-studio/tests` and `old-studio/tools` on 2 January; 92 files there name the canvas. Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/`, every other part of `packages/`
  and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
  In the other parts of the canvas only the door changes (`python3 -m engine.doors --write <the files>`), never a line below it.
- **Nothing written twice is made one here** (the step's "Not included"; stage 8). The store's copy of the theme's cleaner stays as it is, beside the page's.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session. No key, token or real sign-in is asked for or used.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move. A cleaner that looks too loose or too strict to you is carried as it is, and told.
  **The repository is public.** Anything by which something acts in the page goes to the coordinator's session alone: never on a pull request, in a commit, in a test's name or in the notes.
- **Who else is in these files.** Neither of your two old files is in another move's hands. You meet others at these places:
  - Step 60 (the cleaners, move 3 of 4: `pivot.js`, `views/lib/widgets/sviews.js`): you wait for it. Line 167 of `model.js` asks `PORTAL.sviews.take`: the name stays where step 60 left it, and you leave that line's question as it is.
  - Row 3 of step 59 (`filelook.js`, the logo's cleaner, on `-2`): line 30 of `objects.js` asks `PORTAL.filelook.logoSrc`. Each side leaves the other's line as it is. It changes neither mark.
  - Row 7 of step 59 (`ingest.js`, on `-3`): none of your files, and no made script of yours. It changes the mark of the rules: you do not, so you need not wait for it, but your build must show `main`'s mark.
  - Step 55 (Links: `chapters.js`, `viewlink.js`): none of your files. It changes the print of the code, in the tag `view-lib-kpi`: you do not touch that tag.
  - The steps of the object parts will take the five stretches you leave: the coordinator puts their rows right after yours is merged. Say today's lines of each in your report.
  - Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
    The rule of the join: whichever is merged later keeps `main`'s `apps/bridge/src/names.json` with its own names added, takes `main` in,
    runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"), writes the doors anew with `python3 -m engine.doors --write <the files>`,
    never mends a made list or a carried file by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
    **Count the counts of `where-every-file-goes.md` from the rows** ("The numbers", "Files that have moved"), after each join: git joins equal numbers silently, one too few.
    After taking `main` in with a new part: `npm install`, or the session's own gate is red.
- **By the owner's word and what the last moves taught** (decisions 82 to 85 and 88; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
    What is left of `canvas/model.js` and `canvas/objects.js` for the page (the lines that open the function, the lines that ask the page) has no step: say which you advise.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run, cases proved. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: the canvas is such a script once it takes your set. That is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. `--write` remembers: a list written once with a wrong row marks it "moved" the next time; take `main`'s list back and write it anew.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-values/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
  The tests of every part whose made script holds a file of this part, and `apps/bridge/test/*.test.ts`: `packages/ground-figures`, `ground-counting`, `ground-words`, `ground-sheet`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte. Say the mark of the rules and the print of the code on `main`'s page and on yours: the same.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
  `check-canvas.mjs`, `check-store.mjs`, `check-presets.mjs`, `check-figures.mjs` and `check-served.js` are among them, by their names.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: a slide's editing screen with a thing of every kind, a theme's three pages in Settings, a presentation played, a dashboard with a tile's look, a presentation opened from a file,
  a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request. Look at the pictures, not only at "the same".
- What section 4 asks: cleaned by one build beside the other, letter by letter, for each kind.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; what moved by hand, what stayed and why, with today's lines of every stretch left in the two old files; which built files differ, and that neither the mark of the rules nor the print of the code changed;
the checks with their exact counts; the calls of a nudge, of Undo and of a scroll, `main`'s and yours; every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked.
The details stand once, in the pull request. Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-fable-5-2` at `medium`, named by your start. Why more than the least, and why not `claude-opus-5-6` at `xhigh`: both rows are safety doors, and the widest of the whole part.
Everything kept on a slide or a theme's page, sent by the store or read from a file comes into the page through these lines; they run at every nudge, 227 calls under its ceiling; and they are tied to five stretches of parts above them, which stay.
The second pull request (row 1) is started on the same model.
