# FULL1, part B: the parts together, first half

The walkthrough session's report on `docs/briefs/FULL1.md`, 27 December 2026. Nothing was mended and no check was changed.

## The head
`main` at f39ba8b6 (its code: 010c35e0). A fresh `python3 -m engine build` equals the committed `site/`; `python3 tools/tokens.py --check` is clean.

## The counts
`tests/points.json` holds 519 points with a `press`; the odd places of that order are 260, from D1 on. All 260 were pressed once.

| Run | Green | Load | Known | Older | Today | Not finished |
|---|---|---|---|---|---|---|
| 260 | 257 | 1 (V22) | 1 (F516) | 0 | 0 | 1 (D11) |

**No fault of the app was found in this half: no lost work, no wrong figure.** Nothing red here comes from today's five steps.

**How it was run.** 13 runs of 20 ids, three at once and not four: each run opens up to six browsers, and three already kept a machine of four processors more than full. The red ones then alone, and F516 and D11 also on d4bbdfdc, in a worktree built there.

## The red ones
| Point | Which | The check or the app | What a person sees, with its steps | How bad, how often | The file a mend would touch |
|---|---|---|---|---|---|
| **F516** A dashboard downloaded after a level was gone down to, a table sorted, a colour put away | known (section 7), red with the same lines on d4bbdfdc | **the check** | What should be seen. Go down to Spain in one chart, press the heading Hours of the table beside it, put Online away, Download as a page: the table is in the order of the hours in the app and in the page, the level and the colour put away stand there too. The check presses the heading at once after going down; in that moment the table gets a line over it ("Spain: Oct jumped to 44,898 ...") and the press does not sort. With 0.2 seconds between the two it sorts (tried at 0, 0.2, 0.4, 0.7 and 1.5 seconds: only 0 misses) | nothing wrong for a person | `tests/points.json`, F516: a wait after its second line. With 1.5 seconds put there in a scratch copy, the whole point is green to its end |
| **D11** A workbook's rules, lists to choose from, notes and links | not finished: its state is `open`, step N-WB of `docs/plan-next.md`; also in section 7; red with the same line on d4bbdfdc | the app, not built yet | A workbook with a list, a note, a link and a colour rule is brought in: its cells come in right, and nothing says "1 list, 1 note, 1 link, 1 rule left out" | no find | the step N-WB |

**V22** (a pivot in the downloaded page) was red once in the crowded run and green eight times after: once alone, three side by side, four side by side. In the red run the field Shop, dragged to the box Rows, landed before Country instead of after it, so the pivot was grouped by shop first; its figures were not looked into further. Counted as load, as the brief says. It is not on section 7's list of those that fall under load.

## Seen beside it
- **F43** (slides in the dark) is still marked `open` in `tests/points.json`, and its press is green to its end.
- The order a reader gives a table by pressing a heading is gone after a reload of the app: the table is again in the order of its first figure. I found no rule that says which is meant; it is not counted as a fault.

## What was not checked
- The points at the even places (part C), and the 643 points of the list that have no press.
- Each press ran once, as the list writes it: in the light look, in English, at the runner's own window size. Not in the dark, in French or on a phone beyond the presses that ask for it themselves.
- A green point is green by its own check's words; the pictures of the green ones were not looked at one by one.
- The published link was not pressed: the runs are on the built test page.
