# DN1: the list of points holds itself (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator. Branch: XH1's worker's own (`claude/da-xh1`), right after XH1's second part, before XH2. Decisions 9788 to 9791. Read `docs/briefs/dive/done.md` (the rule, the owner's words), `docs/briefs/dive/points.json`, `tests/habits.json` and `tools/habits.js` (your own model).

## What is built

1. **The list where the checks read it**: `tests/points.json`, from `docs/briefs/dive/points.json` (moved, one list, the brief's folder then names it): each point `{ id, what, today, step, by, state, good: "what good looks like, in the owner's plain words", done: [ "when ... then ..." ], press: [ ... ], shot, word }`; `word` the owner's, for one taken off.
2. **`tools/points.js`**: presses a point on the page it belongs to, by the presses of `tools/habits.js` grown for a dashboard, a slide, the home and a downloaded file (never a second engine of presses); run by the unit suite where a browser is present, side by side, and for one point or one step alone from the command line in under a minute; a picture of each at a size a person can judge.
   **A press follows the result to its end** (the owner: "not just that the UI looks like the feature, but that in the backend it fails"; `done.md`, point 2): Save, a true reload, the chart or slide that draws on it, the downloaded file read again, Undo, an untidy and a large file, a wrong input; each point's list says which of the six it holds (`ends`), and the reason for one left out.
3. **`tests/test_points.py`, the guard**: red when a point is `done` or `agreed` with no "good", no "done when", no press, no `ends` or no picture; when an id of `docs/briefs/dive/*.md` is in no state; when one is gone or taken off with no word of the owner; when a press of a `done` point fails. A planted case proves each.
4. **The score as a page**: `python3 tools/points-page.py` writes one page (the look of the owner's page "The deep dive", light and dark, a phone): how many of each step are done, each point with "What good looks like", its state and its picture; the coordinator puts it on the owner's link after each merge. Not part of the app.
5. **The charts and the pivot join the list** (C and V): every line of `docs/briefs/charts-list.md` and of `docs/briefs/PT1.md`, with their state today.
6. **The first presses**: every point this evening's merges and running steps closed or close (XH1's habits, FV1, QB2, SV1, MS1a), so that the score starts true; what is only partly closed says `open`.

Nothing of the app is changed. No product name of another company in any file. All unit tests; the whole suite must not grow by more than two minutes on this machine: say what each press costs. A draft pull request, ready when the checks pass; a report with the first score. Do not merge.
