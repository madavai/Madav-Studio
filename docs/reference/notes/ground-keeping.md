# Notes from "Keeping and sharing" (step 50)

For whoever moves row 9 of this step, and steps 51 to 53. Only what is new beside the notes of the moves before it; `ground-reading.md` and `the-bridge.md` are read first.

## What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `functions/api/store.js`, lists joined | Nothing | It runs on a server: the web address takes the file as it lies, and the bridge carries a part into the page alone | Step 148 |
| **2**, `assist.js`, the talk | By hand, whole (`talkKept`) | Nothing of the row | |
| **3**, `collect.js`, the basket read and kept | By hand, whole (`basketKept`) | Nothing of the row. What a piece is and how a basket is cleaned is handed in (`clean`, `one`, `sig`) | Step 59, the cleaner |
| **4**, `drive.js`, the saved copy's rules | By hand, whole (`savedCopy`) | Nothing of the row. `text` is handed in | |
| **5**, `editor/head.js`, keeping | Nothing | Every line reads or sets the live state `E` or calls the screen. The one comparison in it that does not would be a call more at every key | Step 130 |
| **6**, `gridsheet.js`, two small choices | By hand, whole (`smallChoices`) | Nothing of the row | |
| **7**, `icons.js`, icons of one's own | By hand, in part (`ownIcons`): the cleaner, the list, its keeping, the rule for a backup, a name given, an icon taken away, the limits | `markOf` (it draws), `builtIn` (it reads a block of the page), `mineTake` (it fills the picker), `mineAdd` (it reads a file, by `PORTAL.pictures` and the canvas) | Step 74 |
| **8**, `ideabox.js`, ideas looked at | By hand, whole (`ideasLookedAt`) | Nothing of the row | |
| **9**, `ingest.js`, the database and unsaved typing | Not yet: below | | The second pull request of step 50 |
| **10**, `sendto.js`, the old dashboard | By hand, whole (`oldBoardMoved`) | Nothing of the row. `rekey` was never of it | |

## Where the made scripts are

- **`keeping-app-alone.js`** holds the four pieces the app alone has (rows 2, 3, 7, 8), in the tag `shell-join`. That tag is read before all four and has no `data-part`.
- **A downloaded presentation carries every tag with `data-part`**, `shell-dbopen`, `shell-drive`, `shell-sendto` and `shell-icons` too, whatever `never` says in the one list: `never` keeps a script out of a downloaded dashboard alone.
  So the icons' piece may not stand beside `icons.js` or `dbopen.js`: it lay between the marks a file leaves out, and a made script has no marks.
- `drive-saved-copy-parts.js` and `sendto-old-moved.js` stand in the tags of their old files. A presentation carried those rules before, so it grows by the bridge's own code alone, 1.6 KB for each.
- The two small choices joined `gridsheet-french-spanish.js`, which `gridsheet.js` asks already.
- One made script instead of four saves 4.6 KB before the first screen. Its one name on the bridge's list, `cutKeepingAppAlone`, is asked by four old files, and the list does not see which piece each asks. The script goes when the last of steps 59, 74, 115 and 131 has taken its piece.

## How a store is handed in

- **As a question, asked inside the same `try`**: `small: function () { return localStorage; }`. A browser that refuses its store throws when the name is said, not when it is read. Handed over as a value it would stop the whole script as it loads.
- `test/handed.ts` has a store that can be full or refused, and writes down every asking. So the kept stories hold not only what comes out, but what was read and written, in its order.
- **A question is a call, and the nudge of a slide counts them.** The ideas are asked at every nudge: the first cut counted 29,775, two calls more than `main`: one for the rules of the ideas (`rules`, asked by `shown`), one for the visit's store (`visit`, asked by `meet`).
  The first is saved by handing the rules over by name, for `ideas.js` is read before and nobody replaces them; the other by asking what is held as `kept || load()`. The count is `main`'s again, 29,773. `tools/perf/budget.js`, stopped after its step `slide.undo`, says it in ten seconds.
- A time is handed in twice over: how a written time is read (`read`), and how a time stands in the reader's own day (`day`, five figures). `test/values-alone.test.ts` refuses a clock's own hours.

## Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `icons.js` (`check-canvas.mjs`, which most checks of the canvas take their loader from, and `check-deckfile.mjs`) | `keeping-app-alone.js` |
| `assist.js` (`check-assist.mjs`, twice) | `keeping-app-alone.js` |
| `drive.js` (`check-drive.mjs`) | `drive-saved-copy-parts.js` |
| `sendto.js` (`check-sendto.mjs`) | `sendto-old-moved.js` |

- All are red as they load, none in silence. `tests/test_ideas.py` looks for the rules of the ideas being asked in `ideabox.js`, and finds two of the three in the part.
- Right, and holding less: `check-drive.mjs` line 142, `tests/test_drive.py` line 67 and `tests/test_sendto.py` line 43 (no page and no store in the rules), `tests/test_slice.py` line 48 (what never goes into a downloaded dashboard, by name),
  `tests/test_assist.py` line 113 (the name of a secret), `tests/test_cells.py` line 63 (how a sheet is held), `check-ownforms.mjs` line 109 (the name of a shape in the icon picker).
  Five more were found by the reviewer: `check-grid.mjs` line 168 (how often the rows are drawn), `tests/test_away.py` line 62 (a window that listens to its own veil), `tests/test_menu.py` line 69 (the old rows of themes), `tests/test_inplace.py` line 33 (a name typed in place), `tests/test_rails.py` line 98 (the class `co-seg`).
- **The part's own tests are no reason to pass such a check over.** They hold that no piece names the page or a store. They do not know the words an older check forbids or counts (`.target === back`, `themeTiles`, `inplace.edit(`, `co-seg`, a fifth `rowsOf(sc, body`), and a piece with one of them in it stays green everywhere else.
- They were found by a small file before each check: in Python `assertIn`, `assertNotIn`, `assertRegex` and `re` are wrapped and every start of a program is skipped, so that all unit files take some minutes; in Node `includes`, `indexOf`, `match`, `test` and `exec`.
  Each notes its line where the text holds a word of the moved lines, on both builds. Then each is shown what it forbids, laid into the moved lines.
- `test_icons.py` holds that the tag `shell-icons` has `icons.js` alone, and `test_sec.py` that `icons.js` says `P.icons.keptRules[OWN] =`.

## Row 9, for the worker who moves it

Nothing of it is moved. What was found, on `main` at `417627d`:

- **The lines of `ingest.js`**: 1175-1325 (from the note over `DB` to the end of `tx1`), and of the object `PORTAL.ingest` the members `unsaved` (1397-1476), `everything` (1477-1487), `restore` (1488-1498), `versions: VT` (1499), `kept` (1507-1516), `NOTREAD` and `unread` (1517), `mark` (1518-1522), `head`, `behind`, `BEHIND`, `tile`, `marked`, `keep`, `forget` (1523-1563).
  Between them stand members of others: `kinds`, `progress`, `cancel`, `piece`, `where`, `day`, `form`, `tables`.
- **One maker in the part**, called once where line 1176 stands today. The object takes each member back at its own place, so its names keep their order.
- **The agreed place** is the made script `ingest-file-plain-values.js`: every check that loads `ingest.js` has it already, the background reader's text holds it, no script file is added and no name joins `RULED`. The store's lines are in the mark of the rules today and stay in it.
- **Handed in**: the opener of the database (`PORTAL.dbOpen` with the store's name), the deleting of the old one, `IDBKeyRange.bound`, the two small stores, `navigator.locks`, the clock, chance, `Date.parse`, the path, whether it stands in an artifact; of `PORTAL.sources` by name `parts`, `brief`, `health`, `pieces`, `bulk`, `whole`, `briefOf`, `SHEET_LISTS`, `MAPS`; of `PORTAL.versions` `put` and `room`; `PORTAL.late`; `didPart`, which stays, for the reader is handed it too; the telling that the workspace changed; `pad` and `beside` of the reader.
- **In the background reader** the same lines run with no window and no store: `sessionStorage` is asked there inside a `try` and throws. `location` is there.
- **Strict**: nothing found that would change. Every write goes to a record the store gave or the piece made; `keep` writes `wait` and `late` into what its caller hands it, and each caller hands a new object.
- **An old fault, kept as it is**: `settle` (line 1451) calls `beside(id, by)`, the reader's rule of a sheet's pivot tables, where `nextTo` is meant. It throws, and the next line passes over it. The name has to be handed in so that it still throws.
  Seen in a browser: the database busy, a window open with typing not saved, a second window on the same source that is typed in and left at once. Its words are not offered while the first window stays open, and are offered, joined to the first one's, once it is gone. Not tried: the first window saves.
- **The browser proof** of the second pull request: an older store laid down as `dtc-portal-data`; a source kept in parts; typing found again after a reload; two windows, one of each build.

## How it was proved

- Old and new beside each other, each old file whole in a box, each asking of a store written down: 1.5 million made-up questions, a quarter with a store that is full or refused. No answer and no asking differs. A fault laid in was seen.
- The kept stories were chosen by breaking one place at a time. Limits (60,000 letters, 200 outlines, 30 documents) are tests by hand: a made-up story that reaches them is too large to keep.
- **The old lines of a strict file have to be recorded strict.** `portal.sums` holding a bare number was written by the loose box and not by the page.
- **A browser's very first visit loads twice**: the example is laid in, and the page loads again by itself. What the example brings too is written whole as the page leaves, from a reading about a third of a second old: an idea looked at (`portal.ideas`) or a dashboard made (`portal.pages`) in between is gone, on `main` too.
  The basket, own icons, the talk and the two small choices stay. Keeping the same kind of thing again just after hides it, for that writes the whole list anew. In a test: wait, and load once more, before anything is kept.
- **Words typed into a source that other pages read go nowhere**, and a space among them scrolls the page. To try typing, make a source of one's own.
- The same address for both builds, and only the files behind it exchanged: so both have the very same stores.

## The time it took

About an hour and a half in one session, 1 January 2027, by its clock. The seven pieces stood, carried, compared and with their tests, a quarter of an hour after the word to cut.
The rest was the proof in a browser, one round of the old check programs on each side (half an hour each, two programs at once), and the walk's twelve blocks.
