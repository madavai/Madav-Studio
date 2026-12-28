# VF1: a downloaded page counts as the app does when a filter is pressed in it (F616, F324, F423, F619)

Written 25 December 2026 by the coordinator (`session_01R7sWULVF7hVF3YGAeXbYqH`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Why.** Three wrong figures of one kind: the page a person downloads works its tiles out again by itself when a filter is pressed there, and it does not know what the tile knows in the app. The owner: HTML first (`docs/briefs/dive/done.md`, point 9): what is sent to others as a page must be right.

**Read**: `AGENTS.md`, `CLAUDE.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with the session above as the coordinator); `.claude/rules/viewer.md`, `filters.md`, `kpi.md`, `everywhere.md` and the parts of their references you change; the three points in `tests/points.json` (F616 stands on the branch `claude/coordinator-12` until its papers are merged).

1. **F616**: a tile with a filter by words of its own (contains, begins with, does not contain) loses it once another filter is pressed in the page, and counts rows it should not. It keeps it.
2. **F324**: a calculated rate (Margin %) stays as it stood and the tile says so. It follows the page's filters as in the app: the average of the rows that show.
3. **F423**: a tile that stands apart keeps its own figure whatever is pressed in the page.
4. **F619**: a funnel set to more or fewer than ten steps shows ten in the page once a filter is pressed there (`templates/viewer.js`, `fa.slice(0, 10)`; the app: `def.n || 10`). As many as in the app; look for the same in every form that has a number to choose.
5. **Then look for the next.** Lay the app beside the downloaded page under the same presses: every kind of filter a tile can have (members, all but these, by words, by days, by a figure, the ten largest), each beside a page filter, a click on a chart, a dropdown, a tab and Clear; for every chart form, tables, pivots and figures with a goal. `tools/charts-file.js` does it for the forms: this is its brother for the filters, kept for good. What is wrong and small you mend; what is larger you name to me and it gets a number.

**The cause, not the places**: the page asks the same rule the app asks. Where the page has a rule of its own beside the app's, say so with its place: the owner is looking at just that in a session of its own now (one engine, and where it deviates). Do not rebuild the viewer: this step makes the filters of a tile one rule, no more.

**Done when** each point is to its ends (`done.md`, point 2) in the downloaded page of a dashboard and of a presentation, opened with no network, light and dark, in French and Spanish, at 390 with a finger; each has a press kept for good, red on `main`. The page is not more than a few KB larger: say the figure. The app itself says the same as on `main`.

**Branch** `claude/step-vf1`, from `main`. Beside you: KN1 (#1288) takes code out of `templates/viewer.js`, `filters.js` and `kpihost.js`; HF11 (#1300) works on what a page reads as it loads and on `tools/charts-file.js`; both may be on `main` before you: take them in. A name is given once in a script (`tests/test_onename.py`). `docs/points.md` stays as `main` has it. Decisions 10118 to 10120.

**Report**: say the step back in at most ten lines first, with what you found on `main`. A draft pull request from the first push. Before "ready": the ten things of `done.md`, point 11; the walk's blocks of the files touched (never the whole suite: `docs/briefs/JOIN.md`). A reviewer that did not build it presses each point; your session ends at the merge.
