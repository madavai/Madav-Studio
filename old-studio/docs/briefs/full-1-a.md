# The full test, part A: the single parts

The walkthrough session's report on `docs/briefs/FULL1.md`, part A, 27 December 2026. Nothing was mended and no check was changed.

## The head
`main` at `f39ba8b6` (its code is 010c35e0; since then only `docs/handoff.md` moved). A fresh build equals the committed `site/`; `python3 tools/tokens.py --check` is clean; `npm ci` first.

## The counts
| | Files | Tests |
|---|---|---|
| Run | 211 | 1,023 |
| Green | 209 at the first run, 211 with the two run alone | 1,020 at the first run |
| Load (red beside others, green alone) | 2 | 2 |
| Known | 0 | 0 |
| Older | 0 | 0 |
| Today | 0 | 0 |
| Not finished | 0 | 0 |
| Skipped | 0 | 1: `test_brand`, `test_the_emblem_is_shown_the_same_way` ("no emblem is plugged in") |

- **The budgets**, alone at the end: 12 of 12.
- **The empty start** (`tools/check-start.js`): 10 of 10, no script error; the presentation's file was opened by LibreOffice, four pages.

**How it was run.** One process a file, four at once, 20:22 to 21:04 UTC, each with a temporary folder of its own; then the red ones, the budgets and the empty start one after the other with nothing beside them. `test_tilecopy` was left out of the first run by a slip in my list and was run right after it: 5 of 5.

## The red ones
No red one is left, so there is no row for the table: nothing was found wrong in the app by this part, and no check is behind. None needed the comparison with d4bbdfdc.

The two that were load, with the reason:

| Name | Beside others | Alone | Why |
|---|---|---|---|
| `test_says` | the browser's page crashed ("Target crashed"), 85 s | green, 43 s | The machine's memory ran out: the system's log shows a browser process ended for it at about 21:02 UTC, when this file was running. **Not in the list of section 7** of those that can fall under load |
| `test_members` | one line of `tools/check-membernames.mjs`: "the names that went are bounded" | green, 72 s | The line also wants the work done within 5 seconds of the clock; every other value in it was right. Alone it takes 2.8 to 2.9 seconds (three times). Named in section 7 |

`test_notices`, `test_split` and `test_panel_pictures`, named in section 7 as able to fall under load, were green beside the others.

## Seen beside the checks
- The first build on Python 3.13 prints "SyntaxWarning: invalid escape sequence" for `engine/build/app.py`, line 154. The page built is the same; it stood before today's steps too. No person using the app meets it.

## Not checked
- The one skipped test above: it needs an emblem, and none is plugged in.
- Python 3.8, Windows and macOS: this was Linux with Python 3.13 alone.
- What these files do not press is not said here: the parts together and the whole app are parts B to E. As nothing stayed red, nothing was pressed by hand in this part.
