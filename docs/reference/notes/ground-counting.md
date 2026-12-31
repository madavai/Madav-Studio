# Notes from "Counting" (step 38)

For whoever moves the next part of the ground, and steps 39 to 42 of this one. Only what is new beside `docs/reference/notes/ground-figures.md`, which is read first.

## What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, budget, burn-down, break-even | By hand: `runOf`, `burnOf`, `statusOf`, `cardsOf`, `drainOf`, `evenOf`, `snowOf`, `paceOf`, `bucketOf`, with `monthOn` inside | `leverOf`, `zoomOf`, `morphOf`, `storyOf`, `ticksOf`, `queueOf`, `relayOf`, `benchOf`, `spendOf`, `basketOf`, `reviewsOf`, `wpOf`: below | Step 88, `blocks.js` |
| **2**, records, pace, stock | By hand: `lampOf`, `rateOf`, `stockOf`, with `monthDays` inside | `frame`, `phrase`, `aim`, `hitOf`, `recordOf`, `fewOf`, `starsOf`, `oneIn`, `lapsOf`: below | Step 88, `blocks.js` |
| **3**, forecast, outlier | With the program, `--lines 3:1822-1828,1834-1837`: `apart`, `quads`, `civil` | `series`, `ahead`, `pairs`, `daysTo`, `poly`, `along`: below | Step 88, `blocks.js` |
| **7**, which grouping comes next | By hand: `start`, `order`, `level`, `trail`, `said`, `txt` | The drawing of the stage, which was never of this row | Step 126, `dive.js` |
| **4, 5, 6**, series, sort, table as figures | Nothing | They ask the table's rules of `cells.js`: `tnum`, `tdate`, `tdays`, `tfmt`, `roundUp`, `tview`, `tbody`, `tfig`, `TRULES.hundred` | Step 43, `cells.js`, or right after it |
| **8**, exact adding | Nothing | Its switch is live: below | Step 40, `views/lib/widgets/lines.js` |
| **9**, rows filtered, searched, ordered | Nothing | It asks `PORTAL.filters`, `names`, `ledger`, `sources` and `kpiHost` | Right after step 41, which moves the first three. Of `sources.js` it asks three small rules of days (`monthIn`, `dayWords`, `firstDay`), which move only with step 136: they have to come down first, or be handed in |
| **10**, which word a total needs | Nothing | It asks the reader's rule of a rate (`PORTAL.ingest.page.rated`) and the language in use | After step 48, `ingest.js`, and step 37, `shell/speak.js` |

**Most of what stays of `blocks.js` hangs on one line.** Its members' words go through `wsay` and `bare` to `PORTAL.exact.cell`, or through `scaled` to `PORTAL.motion`. `parts` asks `wsay`, `series` too, so all that uses one of the two waits. Three wait for something else: `queueOf` asks `deal` and `apportion`, which the drawing asks too; `wpOf` reads `WP0`, a value others use; `frame` reads `FRAMES`, a list that is filled while the script loads.
It goes when `blocks.js` itself moves (step 88, `packages/object-chart-blocks`): that part can ask `ground-figures`, and this one no longer needs the shared name for it.

## The refusals, and what answered each

- **"NOTUP is no function"**, **"it sets something while the script loads"**: those lines stay behind; the functions round them go.
- **"it uses … of the function it stands in, which nothing outside can reach"** (`blocks.js` is one closed function). The small rules `r3`, `nice`, `whole`, `civil` and the pattern of a month's key are asked by hundreds of drawing lines, many times a frame.
  A thin line for each would cost time, so they stay in `blocks.js`, and the part has its own (`src/blocks-figures.ts`). They become one when `blocks.js` moves.
- **"DEEP is no function"** (`dive.js`): the two figures `TOP` and `DEEP` are asked by the rules and by the drawing. Both have them, until the drawing moves and brings them in from here.
- **A stretch cut by hand in the program's own form is carried by the program.** Its first line reads as the program's, and its last hangs the functions under the name the program would give (`cutDiveGroupingComesNext`). Its row in `scripts.json` and its tag are written the same way.
  Then `--only carry,bridge,build,mark` does the rest, with nothing refused.
- **A pattern (`/…/`) at the top of a file two made scripts share is refused**: the program cannot tell that it remembers nothing. Written inside the function that uses it, it is taken.
- **The program's thin lines ask `PORTAL` by that name alone** where the old script reaches it by a name of its own (`G.PORTAL`, `P = (G.PORTAL = …)`). On the page that is the same.
  An old check that hands the script only a `window` does not find it. Here they were written as `G.PORTAL` by hand.

## A made script is strict since step 302

When these pieces moved it was not. They were compared on 4.3 million made-up values, and that was the one difference: `level` (`dive.js`), handed a text where a description belongs, went on where the old line had stopped. It stops again: `docs/reference/notes/the-bridge.md`.

## Exact adding has a switch

`PORTAL.exact.on` is set to false from outside, and `add` reads it at every addition. `tools/check-exact.mjs` holds that, and `tools/perf/exact-list.js` measures with it. The bridge hangs plain values: a moved `add` would not hear the switch.
One script of the page reads it, `views/lib/widgets/lines.js`, whose sums are a row of this part too. The two go together.

## Which old checks load one script alone

| It loads | It needs too, before it |
|---|---|
| `blocks.js` | `blocks-forecast-outlier.js`, `blocks-records-pace-stock.js`, `blocks-budget-burn-down.js` |
| `dive.js` | `dive-grouping-comes-next.js` |

| It reads the text alone | It needs too |
|---|---|
| `check-blocks.mjs` line 17, `check-dive.mjs` line 10: no page, no clock, no chance | The text of the same made scripts |
| `tests/test_blocks.py` line 33: no `window.` | The part's four files of blocks (`packages/ground-counting/src/`), for a made script itself says `window.` |

- **A check that only reads the text holds less too, and stays green.** `tests/test_blocks.py` refuses `window.` in the text of `blocks.js`, and the two check programs refuse a page, a clock and chance the same way. A stand-in that throws finds who asks for a piece, never who reads its text.
  So search the checks for the file's name as well, and look at every "not in" they say of it. Then put the forbidden word into each piece that left, and see the check turn red.
- **`check-blocks.mjs` ends with exit code 0 when it is red**: only its last line says "1 failed". Read a check's words, not its code alone.
- **How the old answers were kept**: the old file run in a sandbox of its own, with one line put in before its end that hands out its inner functions. So a function nobody outside could reach is compared too.
- **How to know that a test holds the piece**: break one rule at a time in a copy of the part, and see that a test is red. Thirty breaks chosen by hand were not enough: the reviewer found thirteen edges no test saw.
  So let a program break every comparison, sign and number by itself (507 here, a minute). For each one unseen, look for a small case on which the broken piece answers otherwise, and ask the old lines for it. 45 stay unseen: none of them can change an answer.

## The time it took

About an hour and a quarter in one session, 29 December 2026. Reading, judging, writing, cutting and carrying took the first quarter of an hour; the rest was proof. The 176 old check programs beside `main`'s took 35 minutes, three at once with a browser beside them.
`check-membernames.mjs` is red now and then on such a crowded machine, on `main` too, and right alone.

## Move 2 of 5 (step 39)

Only what is new beside the first move above and `docs/reference/notes/ground-figures.md`.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **5**, `thennow.js` | With the program, the only row it takes as the plan has it. Its four names were made clearer by hand afterwards: below | Nothing of the row | |
| **2, 3, 6, 7, 8, 10** | By hand, whole: `notice.js`, `sortcard.js`, `timeplay.js`, `versdiff.js`, `versions.js`, `widgets/beside.js` | Nothing of the rows | |
| **4**, `sources.js` | By hand: 41 functions and four sentences, as one made set (`sourcesRules`) | `perLaid`: the only one that writes into the record it is handed, and it asks `bare` and `noted` of `ingest.js` | Step 136, `sources.js` |
| **1**, `ingest.js`, `front` | Nothing | Nobody asks for it. It adds through `PORTAL.exact.add`, whose switch is live, and a cut there changes the mark of the rules | Step 48, `ingest.js` |
| **9**, `viewer.js` | Nothing | It reads the state of the viewer (`S`, `C`, `MI`, `DIM`), which `lay` gives another value for each source of the file | `viewer.js` itself |

### The refusals, and what answered each

- **A value others use** (`SPEEDS`, `KINDS`, `FORMS`): the cut file offers the value itself, and the old file reads it once where it stood.
- **A name that is given a new value by the piece** (`NAMES` in `beside.js`, which the drawing reads afterwards): the old line hands in a function that is told the new object, at the very moment the old line set it.
- **It asks something that has not moved**: the old line hands it in, by name. Where some of it comes later or may be missing, it is handed in as a question (`page: function () { … }`), so that it is asked each time, as before.
  Never a whole home (`P.sources`), and never `P` itself: the bridge's list then counts every name under it as asked for, and says of the script that it "walks" over all of them.
  Look at what changed in `names.json` before the first commit: it should be the new names and nothing else. Here `sortcard.js` had become such a walker, and no check said a word.
- **Forty functions that ask each other** (`sources.js`): one function makes them all from what it is handed, once, as the table's rules of step 43. The old file reads them into names of its own, so the lines that stay did not change by a letter.

### What the next one has to know

- **A bare name at the front door changes scripts that have nothing to do with the step.** The program cut row 5 with `clean`, `name`, `periods` and `pick`. The builder then called a word of the bridge `name2` in every made script of this part, and four built files that no row touched were others.
  Clear names (`thenNowName`) put them back byte for byte. So look at the list of built files that differ, and ask of each why it does.
- **The kept answers write an odd value as `{ "is": "NaN" }`, and a column of one's own has a field `is`.** Every such column was read back as nothing, and both sides agreed: millions of questions, none of them about a formula's column.
  What showed it was a break nobody saw, in a branch that is used every day. `test/old-answers.ts` writes such a thing as `{ "is": "object", "of": … }` now. Look at what is unseen before you trust a count.
- **The TypeScript is made from the old lines by a program that puts the types in**, as in step 43. The proof: the bridge's builder prints both sides without types and notes, the names are given back, and the texts are compared a function at a time. The compiler here has no such interface of its own.
  What was different: the names of three parameters that change their kind, and what is asked of outside.
- **An odd value of 1e300 in a sheet's list of answers** (`sheet.ov`) makes `fillSum` count for ever, in the old lines too. Leave it out of the odd values.
- **Is strict a danger?** Only `ledger.js` freezes anything, and what it freezes are its own answers. The cut lines were asked 1.6 million questions loose and strict, half of them with everything frozen: no answer differs, because the one function that writes into a record stayed behind.

### Which old checks load one script alone

| It loads | It needs too, before it |
|---|---|
| `sources.js` (29 check programs, `sourcekit.mjs`, `make-namesdoc.mjs`) | `sources-columns-changes-headings.js` |
| `versions.js`, `versdiff.js` | `versions-rows-columns-two.js`, `versdiff-two-states-sheet.js` |
| `notice.js`, `thennow.js`, `timeplay.js`, `sortcard.js` | `notice-counts-spike-record.js`, `thennow-years-months-may.js`, `timeplay-months-frame-shows.js`, `sortcard-order-begun-laid.js` |
| `views/lib/widgets/beside.js` | `views/lib/widgets-beside-figures-several-measures.js`, and a `window`: `check-beside.mjs` hands the script a `PORTAL` of its own |

- **`sources.js` asks for its rules while it loads**, so every check that loads it by itself is red at once, and none stays green with a piece missing.
- **Three name it without its ending** (`"sources"` + `".js"`: `check-daycases`, `check-hourcases`, `check-keptorder`). A search for the file's name does not find them; running all of them does.
- **They read the text alone, and would hold less without a word**: `check-notice`, `check-thennow`, `check-timeplay` (no page, no store, no clock), `check-beside` line 10, `check-sources` lines 425 and 830, `tests/test_sources.py` line 48, `tests/test_cells.py` lines 50, 62 and 110;
  and four that count how often a rule stands in `sources.js`, so that a second one written in the part would not be seen: `tests/test_srctabs.py` lines 105 and 142, `tests/test_daycases.py` line 25, `tests/test_formfollow.py` line 25. The reviewer found these four: look for `.count(` and `findall(` too.
  Each reads the part's own file as well now (`packages/ground-counting/src/`), never the made script: that one says `window` itself. `check-figures` line 46 looks for two lines of `derive`, and was red.
  `packages/ground-counting/test/values-alone.test.ts` holds every file of the part to it by itself: no page, no store, no network, no clock, no chance.
- **`tests/test_versions.py`** spells out the order of the scripts in `shell-versions`.
- **`node tools/move.mjs 39 --only mark` writes "(moved, step 39)" behind the row of `sources.js` again**, of which `perLaid` stays. Who runs it, also after `main` was taken in, puts "in part" back.
- To try the lines without touching a check: copy `old-studio` outside the project, put them in there, and run the copy.

### The time it took

About two hours and a half of work in one session, 30 and 31 December 2026, with a pause between. Reading and the plan took a quarter of an hour; the eight pieces, their proof and their tests an hour. The rest was the old checks and the walk.
What would have been quicker: the check programs that read a moved file are known within minutes when each notes what it reads (a small file under `NODE_OPTIONS=--require` that writes down every name handed to `readFile`). With that list their lines can be tried while the others still run.
Two rounds of the 174 beside each other take an hour, most of it in five programs (`check-twotabs` alone nine minutes). `check-membernames` was red once with twenty programs on four processors: it holds a time.

## Move 3 of 5 (step 40)

Only what is new beside the two moves above.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1, 2**, `widgets/dctl.js` | By hand, whole: `pass`, `within`, `keep`, `levers`; `set`, `only`, `join` | Nothing of the rows. The limits of a what-if (-50 to 50) stand in the part too, for the controller asks them | |
| **3**, `widgets/fillmap.js` | By hand, whole, with the three small cleaners between (`of`, `clean`, `asked`) | Nothing of the row | |
| **4**, `widgets/goal.js` | By hand, whole: 21 rules, one function makes them (`goalRules`) | `NS`, `SIGN`: the drawing's | Step 83, the rest of `goal.js` |
| **5**, `widgets/lines.js` | By hand: from the lines a chart counts to the end of `cube0`, one function an engine (`linesRules`) | `LAG`, `back1`, `monthSeen`: the drawing gives `LAG` another value, and they only say a month's name. `CUBES`, the page's book of sums: it remembers, and three files ask the very object. It is handed in | Step 81, the rest of `lines.js` |
| **6**, `widgets/noted.js` | By hand: seven rules, one function an engine (`notedRules`) | `SEEN`: what a drawing run dry leaves behind, set in four places | Step 82, the rest of `noted.js` |
| **7**, `widgets/tablook.js` | By hand | `had`: one line that only asks `figures.js` | Step 42, `figures.js` |
| **8**, `widgets/times.js` | By hand, whole (`timesRules`) | Nothing of the row | |
| **9**, `views/sheet.js` | By hand, whole (`sheetJoined`) | Nothing of the row | |

The program would cut rows 2 and 8 by itself, with bare names (`set`, `only`, `join`), and refuses the others: a helper of the closed function, a value others use, a stretch inside a function.

### What the next one has to know

- **The chart engine is one function that runs once for each page** (`PORTAL.widgets(env)`). A rule of it moves as a function that makes the rules once an engine, handed that engine's columns, lists and measures.
  What other files give another value (`LENS`, `OVER`, `STEER`, `LAG`) is a question, and so is a list that is filled later (`VDIMS`). `LIVE`, the engines' shared object, was asked by none of the nine rows.
- **Strict stops where the old line passed over a write.** The kept sums are frozen (`share` in `ledger.js`), and `yearPut` writes into them: loose, nothing happened; strict, the chart drawn a year back would stop with an error.
  It looks first now (`Object.isFrozen`), and answers as before. No check of the old Studio sees it. Whoever moves a piece that writes into what `cube` gave looks for the same: `blanks` is safe, `derive` (step 42) has to be read for it.
- **Which files of the engine are strict**: `order.js` and `partcol.js` alone. `views/sheet.js` is not.
- **`var x = MADE.x;` in place of the old functions** makes no thin line and no further call. It holds only where nothing asks earlier: a function is there before the first line runs, such a name is not.
  `tmFn` and `tmGroup` had to stay thin lines, for `lines.js` stands before `times.js` and hands them on as it loads.
- **Hand the one function, never its home.** `PORTAL.ledger` handed to `dctlKeep` put `dctl.js` behind two names of the bridge's list it never asked; `PORTAL.ledger && PORTAL.ledger.once` did not.
- **What stands in the same joined script is handed as it is** (`PORTAL.figures.value`), so a question asked for every line of a page costs no call more. What another script hangs is asked each time (`PORTAL.kpiHost.dayIn`).
- **`node tools/move.mjs 40 --only mark` writes "(moved, step 40)" behind the rows of `lines.js`, `noted.js` and `tablook.js` again**, of which something stays, and leaves the first of the two stretches of `dctl.js` without it. Four places in `where-every-file-goes.md` are put right by hand after it.

### How it was proved

- **The example the Studio ships is a test of its own**: 12 dashboards and 20 slides. Each dashboard's engine answers in the browser (`PORTAL.kpiLiveOf().eng[<page>]`: `figs`, `sums`, `noted`, `pin`), so made-up charts can be asked of both builds, with everything real round the moved lines.
  That proves what the part's own tests cannot: that the old file hands in the right things.
- **The old lines beside the new ones without a page**: the old text in a `with` block whose names are questions, both sides handed the same small page. 2.4 million questions, about a third of them with every line frozen.
- **A break that never ends**: turning `i++` into `i--` hangs the breaker. Leave it out.

### Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `widgets/dctl.js` (`check-dctl`, `check-dmove`, `check-chipf`) | `widgets-dctl-does-line-pass.js`, `widgets-dctl-press-mark.js`; run apart, with a `window` of their own, where the check hands `dctl.js` a `PORTAL` that is not the page's |
| `widgets/goal.js` (`check-goal`, `check-cells`, `check-tablook`) | `widgets-goal-borders-change-same.js`; in `check-goal` run apart, the same way |
| `widgets/tablook.js` (`check-tablook`) | `widgets-tablook-totals-averages-changes.js` |
| `widgets/fillmap.js` (`check-chartforms`) | `widgets-fillmap-name-matched-country.js`, in the same box, which has no `window` and needs none |
| `linked` alone, cut out of the text of `views/sheet.js` (`check-divided`) | `views/lib/sheet-joined-source.js` in its list of scripts |

- **No check loads `lines.js`, `noted.js` or `times.js` by itself**: they are read as text, or run in the whole page.
- **Read as text**: `check-figures` 56, `check-ledger` 80, `tests/test_columns.py` 46, 48 and 56, `tests/test_handle.py` 31.
- **Two rules name the files where a thing may stand**, and a made script is a new file: `CHART_HOMES` and `TOP_READS` in `tests/test_core_engine.py` (a chart's form, and the month a controller lays on top).
- **Right, and holding less**: `check-dctl` 130 (no page in the rules), `check-handle` 15 (one limit of a what-if), `tests/test_placed.py` 30 (no unseen mark in what a chart draws). The review found the others:
  `check-figures` 41, `check-namesdoors` 75, `tests/test_behind.py` 51, `test_dashreads.py` 209, `test_dctl.py` 34, `test_drive.py` 89, `test_pagetools.py` 16 and 25, `test_pivot.py` 52 and `test_portal.py` 140. Each reads the part's own file too now.
- **How they are found**: note every search a check makes in a text that holds a moved line, on `main` and on the branch, and look at each that forbids or counts something.
  A search for the words of a check in the moved lines, as I did it, misses a word that is forbidden: it stands nowhere.
- **Hand an old script no `window` it never had**: a use of the page would then pass. The made script runs apart, before it, with a `window` of its own.
- **A file's name can turn a check red**: `tests/test_dashreads.py` refuses the words `sheet-figures`, a button that is gone, in every file of `views/lib/`, and a made script holds its own name and that of the part's file. So the piece of `views/sheet.js` is called `sheet-joined-source`, not as the plan proposed.
  After a script was moved or renamed, run every unit check that walks over the folders again, not the one that was red.
- **Every file in `views/` has to be a view** (`tests/test_portal.py`: it registers itself, and the shell knows it). A piece cut out of a view stands in `views/lib/`. The program would put it beside the view, so its row, its tag and its carried file were moved by hand.
- `check-behind` cuts a stretch of `lines.js` out by the line "---- the lines a KPI counts". That line still stands.

### The time it took

About an hour and a half in one session, 31 December 2026. The nine pieces were written, cut and carried in the first half hour. The rest was proof.
What cost most was too much at once: four check programs, three searches for questions and two browsers together put thirty programs on four processors, and one check was killed for want of memory.

## Move 4 of 5 (step 41)

Only what is new beside the three moves above. Ten whole files, about 2,300 lines.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **4, 7, 8, 9**, `profile.js`, `datarules.js`, `widgets/ledger.js`, `widgets/columns.js` | By hand, whole | A few lines that make the piece and hang it: they hand in what has not moved (`exact.add`, `sources.header`, `ledger.did`, `exact.S`) | Nothing of the rows |
| **1**, `pivot.js` | By hand: the working out, the fields over a list of lines, the lines as columns, the list's order | What is kept, cleaned (`clean`, `read`, `of`, `slots`, `merge`); the ready pivots (`ready`); a part moved between the boxes (`why`, `move`, `out`, `stand`); the names of a value and a field, which ask its tables | Steps 60 (the cleaners), 114 (Find) and 84 (the chart's forms) |
| **2**, `judge.js` | By hand, with lines 460-644 that step 33 left: a rule asked, run, said and read | The rules cleaned (`clean`, `loose`, `cond`, `tree` and six more) | Step 59, the cleaners |
| **3, 5, 6**, `masters.js`, `newer.js`, `filters.js` | By hand | What is kept, cleaned; of `masters.js` also changed (`take`, `accept`, `leave`, `add`) | Step 59, the cleaners |
| **10**, `names.js` | By hand: what a name is and the order of names | What a tile hands to a downloaded file (`handed`, `mined`, `parts`, `telling`, `marked`) | Step 107, Hand on |

The plan's `*.for-ground-values.js` and the other `*.for-….js` files were not made: what is left of the old file is that file, as `core.js` in step 57.

### The refusals, and what answered each

The program refused eight of the ten, and would have carried `profile.js` and `datarules.js` as they are, which ask what has not moved.

- **"… is cut out of it first"** (1, 2, 3, 5, 6, 10): the cleaners are handed to the new rules as functions. Where a cleaner needs a rule of the moved half (`ends` in `filters.js`, `span` in `judge.js`), it takes it back from the made set. Neither side calls the other while it loads.
- **"it sets or hangs something while the script loads"** (8, 9): the one line that hangs it stays, so the moment is the same and the door too.

### What the next one has to know

- **Seven pieces joined the made script of words their old file already asked for** (`pivot-said-sentences.js` and the like), as step 44 did. So no check needed a line to load them, and the page has no script more. The three others are made scripts inside a tag that was there.
  Both parts' names hang under one name of the bridge, and the two parts do not bring each other in. So such a made script goes only when its old file asks for neither: the step that takes the cleaners (59, 60) moves the old file's last lines, and only then does the carried file split in two, each part bringing its own.
- **Words of `ground-words` are handed in, and only their types are brought in** (`import type * as Words`). Bringing in one word itself gave a letter of every made script of this part another name (`n` became `n2`): 15 scripts no row touched were others.
- **`ledger.js` could not come back under its own name.** The canvas in a downloaded dashboard asks for the ledger and counts a small drawing where there is one; that file never had one. `bridge.mjs --check` was red, and right. The old line that hangs it stays, and the file goes without, as before.
- **What stands between the marks of a downloaded file**: `profile.js` leaves out its card's half there, and `worded` with it, which the other half asks for an empty figure. So the old page stopped there in such a file ("worded is not defined"), and stops there now ("ask.worded is not a function"). It is handed in inside the marks.
- **Never strict before**: `filters.js`, `pivot.js`, `ledger.js`, `columns.js`. Asked again with everything frozen, none answers otherwise: they write to what they made themselves.
- **A new name for the bridge's list**: hang it once from a stand-in under the made script's name (`PORTAL.cutX = { … }`), `node tools/bridge.mjs --write`, take the stand-in away, put the carried file there, and write again. The list then grows by those names and nothing else.
- **To show that the same things are frozen**, give the old ledger and the new one the same random work and compare each object they hand out: frozen or not, a write refused or not, the same object or a new one. Break the new one once on purpose: the comparison must see it.
- **The page's weight before the first screen** (`beforeAppKB`, `tests/test_split.py`) grows with a made script that stands before `shell-app`: 20 KB here. Measure it before the pull request.
- **`names.js` remembers what it has read of a name, `ledger.js` its answers, `columns.js` its columns**: each is a maker asked once by the old line. Rows 6 and 9 of the moves above ask the page for the made set; they never make a second.

### How it was proved

- The TypeScript was made from the old lines by a program that puts types in; both sides without types, compared token by token: what differs is what is handed in, and nothing else.
  Look at how often a difference counts, not only at what it says: `seen.add(` had become `seen.ask.add(`, and only the number (four places, not three) and the types showed it.
- The old files and the new ones were asked the same made-up questions through one set of adapters (`test/handed-rules.ts`): 125,000 questions, no answer differs, also with everything frozen for the four that were not strict.
- In a browser beside `main`, into the shadow roots: 138,141 elements, none different.

### Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `names.js` | `names-value-named-ordered.js` |
| `views/lib/widgets/ledger.js` | `views/lib/widgets-ledger-figure-asked-once.js`; run apart, with a `window`, where the check hands it a `PORTAL` that is not the page's |
| `views/lib/widgets/columns.js` | `views/lib/widgets-columns-lines-added.js`, the same way |
| `profile.js`, `pivot.js` where the words were left out, for nobody asked them | `profile-findings-facts-said.js`, `pivot-said-sentences.js` |

- **29 of the 176 check programs were red**, most of them in the line that loads `names.js`. Those that look for a line in the text of an old file read the part's own file too.
- **Right, and holding less**: each forbids something in the text of a file that lines have left. Two kinds:
  - "No page, no store, no clock" (`check-pivot`, `check-judge`, `check-masters`, `check-profile`, `check-newer`, `check-datarules`, `check-ledger`, `check-filters`): `test/values-alone.test.ts` reads every file of the part and sees it.
  - What no other check sees: a rule written a second time instead of asked (`check-judge` 378, `check-masters` 26, `check-newer` 209, `check-datarules` 106), the word `kpiHost` (`check-filters` 9), a formula engine in the profile (`test_cells.py` 51), and the eleven files that read the whole chart engine as one text.

- **A check that forbids words in a text has to read the made script too, not only the TypeScript.** The first lines read the part's file alone, and eight faults `main` sees passed them: `(T as any).rows`, `pr.cols![0]`, `new Set<string>()`, `const FNS: Record<string, number> =`.
  In the made script the types are gone and the pattern meets again. Two more were handed in instead of written: such a check also looks at what the old file hands in, and that the part asks for it (`ask.header(`). Plant each fault in the way TypeScript would write it.

### The time it took

About two and a half hours in one session: a quarter of an hour to read, half an hour for the ten files in TypeScript, a quarter for the leftovers, the bridge and the page, half an hour for the questions and the kept tests, and an hour of waiting for old checks, counts and the walk.
Run the long rounds one after the other: three at once made each three times as slow, and one check that holds a time went red.

## Move 5 of 5 (step 42), the last

Only what is new beside the four moves above. Eight small files, about 460 lines.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **3, 7, 8**, `periods.js`, `stack.js`, `fileplay.js` | Whole, back as made scripts under their old names, so nothing that loads or names them had to change | Nothing | |
| **6**, `widgets/order.js` | By hand, whole (`orderRules`) | One line that makes it and hangs it: it hands in the order "as in the data" of `plot.js`. Nothing of the row | |
| **1**, `widgets/figures.js` | By hand (`figuresRules`), all but the label | `labels`: which figure a group's label shows, of the plan's lines 54-67 | Step 79, the chart |
| **2**, `remark.js` | By hand (`remarkRules`): what is found, its sentences, its fingerprint, a thing's name | `steps`, `stage`: the steps made of it | Step 120, steps and motion |
| **4**, `handle.js` | By hand (`handleRules`): a what-if, a plan's moves, money poured, the period under the pointer | A person's marks cleaned: `pct`, `by`, `marks` and their three small helpers | Step 59, the cleaners |
| **5**, `board.js` | By hand (`boardRules`): the sum of each column, the decision with its day | Cards cleaned and moved | Step 58, the cleaners |

Two rows of earlier steps went along: the period in words (step 30, row 10) in a file of its own, `periods-words.ts`, for its row said "with the rest of `periods.js`, as one"; and `had` (step 40, row 7), which stands in `figures.ts`. `tablook.js` keeps the one line that asks for it.

### The refusals, and what answered each

- **"… is cut out of it first"** (1, 2, 4, 5): those files were not made. What is left of the old file is that file.
- **"it sets or hangs something while the script loads"** (`order.js`): the line that hangs it stays, as for `ledger.js`.
- **`stack.js` stands after the script that asks for it in a downloaded file** (`bridge.mjs --check`): an old script may, a made one may not. Its place in the one list (`viewer`) went from 280 to 179, before the drawing of columns. It only hangs its rules as it loads.

### What the next one has to know

- **A bare name at the front door bit again**: `periods` gave a parameter of `notice` and a function of `pivot` another name in their made scripts. `periodRules` put them back.
- **A function that is never replaced is handed as it is.** `exact.add` is asked for every line of an average, and a question round it would have been a call more each time. `apps/bridge/test/handed-once.test.ts` holds that one script alone hangs it. Its switch (`exact.on`) stays live, for it is read inside.
- **`derive` writes into the sums it is given.** The old line passed over a frozen one without a word, the strict one would stop. It looks first now and answers as before. No chart of the example hands it a frozen one (595 calculations traced on both sides).
- **What a note says is not always so.** The old note of `periods.day` said that 1 January 1900 is 1, as a workbook has it. The code gives that day 2: a workbook counts a 29 February 1900 that never was, so the two agree from 1 March 1900 (61) on. The code is untouched, the note is right now.
- **A fault laid where it runs proves nothing**: `document.title` in a rule stops a check in Node by itself, whatever the check reads. Lay it behind a condition that never holds, and which the builder cannot see through.
- **This project's own checks take old files as their example.** `tools/bridge.test.mjs` wants `fileplay` to be offered by an old script, and builds a page "before" and "after" its move: with the real one moved, both pages would hold a made script and the check would prove less without turning red.
  Its old text stands beside the check now (`apps/bridge/test/proof/before/fileplay.js`), and `motion` is its example of a name an old script offers: whoever moves `motion.js` gives it another.

### Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `views/lib/widgets/figures.js` (`check-figures`, `check-plot`, `check-tablook`, `check-divided`) | `views/lib/widgets-figures-rules-right.js`; run apart, with a `window`, where the check hands it a `PORTAL` that is not the page's |
| `views/lib/widgets/order.js` (`check-order`) | `views/lib/widgets-order-members-stand.js`, the same way |
| `remark.js` (`check-remark`) | `remark-largest-riser-fell.js` |

- **Right, and holding less**: `check-board` and `check-handle` (no page, no clock, no chance: they read the old file alone), and the eleven that read the whole chart engine as one text. One of them, `tests/test_optrows.py`, has a second list of files on another line (39), which the review found: look at every line of such a check, not at the one that was named before.
- `check-stack`, `check-fileplay` and `check-pivot` read a made script under its old name and see a fault laid into the TypeScript: nothing is needed.

### How it was proved

- 95 functions and tables are the very same statements; four differ, each on purpose. 488,000 made-up questions, half with what is handed in frozen: no answer differs. One thing those questions did not hold: `mean` and `over`, handed a **frozen running state**, passed over the write before and stop with an error now (`figures.js` was not strict).
  Nobody hands one: every caller begins with a state of its own, and the reviewer traced 4.4 million adds, none frozen. So the code stays; a new caller never freezes the state it adds to.
- 2,460 breaks, one place at a time; 461 questions kept, and eight tests by hand. 109 stay unseen (and 23 in the compiler's own lines), read one by one: none changes an answer, or a test written by hand holds it.
- **A breaker that turns signs, numbers and texts alone is not enough.** The reviewer left conditions out, and asked "is it true" where the piece asks "is it there": 71 such breaks changed an answer and no kept question saw them, among them the very rule of this part, a blank is no nought.
  So break those two ways as well, and give the made-up questions many noughts, blanks and empty texts: a list of ordinary figures never shows the difference. A stand-in that looks only at how many months it is asked hides which ones: let it answer by what it is given.
- 3,000 charts made up from the example's own, with every calculation, order and way of working a value out, drawn by ten dashboards of both builds: none different.

## Since step 44: its made script holds a second part's piece

`sources-columns-changes-headings.js` also hangs `workbookFormulas`, a workbook's formulas, which stand in `packages/ground-formulas`. One carried file of the bridge brings both in; this part knows nothing of the other.
`sources.js` asks for each in a line of its own. Whoever moves the rest of `sources.js` (step 136) brings each in from its own part, and the made script goes when both lines have gone. More: `docs/reference/notes/ground-formulas.md`.
