# FX15: the show's faults found while the walk's largest blocks were moved (section 17, 23 December 2026)

The brief: `docs/briefs/FX15.md`. Begun on `origin/main` (8136ccb) with `claude/s17-FX14` merged in (it holds FX13, #861): point 4 stands on FX14's
"each dashboard keeps its own filters", so FX15 merges after FX14. Decisions 5775 to 5779
(`docs/adr/5775-the-presenter-window-keeps-the-show.md`); 5780 to 5784 are not used.

## What was built, and where to try it
| Point | What a person sees | Where |
|---|---|---|
| 1. The presenter window | the show goes on when it opens; "Full screen ended for the presenter window. F brings it back."; Escape, the cross and full screen left later end it | Present, N, Presenter window |
| 2. A guided story | "Only the slides with a caption" passes the others in a presentation shown by itself | Present on a presentation, Options |
| 3. A wall screen | a show started from the home without a choice goes on after its hourly reload | the home, Present, Play |
| 4. Saved filters | the mark on the home's tile of a dashboard whose view keeps filters, beside "Yours", under the name | the home |
| 5. A tile's notes | "Les 10 plus grands sur 12, le reste ensemble."; a notice's title and month too; the calculations' names in their lists | a dashboard in French or Spanish |
| 5. A budget column | left at "Not in this file" in Match the columns it is left out, never a grouping (`budOwn` in `templates/ingest.js`, on the data build's word; the file's own columns stay groupings) | Data Factory, Budget, Match the columns |
| 5. The walk's third slide | its rectangle and its ellipse are drawn | the walk only |

## Not built here
- **A pivot's total heading in small letters in a file**: FX14 mends it (`PORTAL.exact.word`), nothing added.

## How
- `presAt` (`templates/present/show.js`), read once by the `fullscreenchange` of `present/shapes.js`; `slides()` and `flowStart` (`present/deck.js`), the window's own rule, asked by the reload too.
- `tSaid` (`templates/shell/languages.js`): a text of several sentences, each looked up alone, all or none.
- The walk's slide had `shape` where the canvas reads `p`, and no fill: `tools/make-walkdash.js`; run again it writes the same `tests/walk_dashboard.json`.

## Room before the first screen
The joined steps stood 2.5 KB over `beforeAppKB` (6,432.5 of 6,430; main 6,418.2, FX14 6,423.6). The notes' rules were folded together, and 56 entries that stood twice, word for word, in `WORDS` stand once (the dictionary they make is the same): 6,427.0. About 3 KB are left for the next step.

## A fault of this step, found by FX14's worker, mended
A note was taken apart into sentences before the older frames that know a whole caption were asked: "Sep €3.28M → Oct €3.27M. Net -€15k. The largest changes first." kept its months in English. The older frames
are asked first now, the notes' own rules stand after all of them and never match across two sentences, and only what nothing knew is taken apart. Compared with `main` on 8,395 texts in both languages (every word of the list, texts
made from every frame): what `main` translates reads the same, but one frame whose inner word is translated now too ("Heures. Un logo animé…").

## Limits
- Notes still in English: a plan or a what-if dragged on a chart, a board to decide at, a rate's and a person counted twice (the built-in pages'), why a chart is not set against the budget.
- The home's own total and three bars of a dashboard's tile are of the whole file (one summary kept beside the source), also where "Saved filters" stands; the hover says only that the dashboard opens with them.
- A browser that takes longer than three seconds to leave full screen ends the show as before.
- Notes only the built-in pages say (what its people charged, a {workId}'s cost) stay English: those pages leave with CL8. "Showing every record." stays English too.
- A dashboard's downloaded file speaks English, as before.

## Checks
- The walk's block "FX15": 10 on the test page, 10 on the app's page; each of its checks fails on the page as it was. "CL4" counted the third slide
  without its shapes (2 things); it counts 4 now.
- The neighbours, each alone on the test page: FX14 19, FX13 17, FX12 16, FX11 18, FX4 7, EN4 15, EN9 41, EN10 60, EN11 19, CL4 4, FR-B 6, FR-N 7, 441 8, the front page 15 and
  its tiles 14, before and after the step 10, presenting 3, the show 4, matching a budget's columns 5, a budget 7, a budget's own columns 8, the languages 3, more French and Spanish 1, the show's list 2.
- The whole unit suite, 137 modules, before the last merges: two failed, neither by this step, both mended since. `test_formclasses`: the class `mini` in `pickCtl` (FX14 mended it).
  `test_budgets`, "drawn late reads as drawn at once": nine tiles of People at a phone's width; on `main` too, four runs of four on this machine. A race of the check: it read after a fixed
  2.5 seconds, and on a slowed phone the notices are laid later; and its wait for the page to stand was handed over as text, which resolved at once, so on a loaded machine it read a page not made yet. `tools/perf/late-check.js`
  now waits for the board's first tile and for the notices laid over it (a wait that runs out fails): 136 readings, none differs, three at once too, and with every profile slowed six times. The same line in `tools/perf/calls.js` (measured by hand) is not changed.
