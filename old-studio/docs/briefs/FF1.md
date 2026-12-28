# FF1: a line of figures is never taken for the names of the columns (F537, F538)

Written 26 December 2026 by the sixteenth coordinator (`session_01R7sWUMg147bMuMW9Tt6Awj`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's yes of that day (observation 556). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; `.claude/rules/ingest.md` with `docs/reference/ingest.md`; `docs/history/check-points-1-2026-12-26.md`, "The last word", F537 with F538 (the steps to see it); F337 in `tests/points.json` (HF3 built the question for one empty name) and `tools/check-headrow.mjs`.

## What is wrong today
1. `Town,,` / `Oslo,A,1` / `Rome,B,2` / `Lima,A,4`: two of three names are empty. The app reads 2 rows and 6 for 3 rows and 7; Oslo, A, 1 become the names; the window says "1 title row: not counted" and asks nothing.
2. The same file, a row `Bern,B,8` added, over a source an earlier version read wrong: 3 rows for 4, nothing asked.
3. The same fault in a workbook (met in D93): titles in rows 1 to 3, the names in row 5, and two columns without a name beside the list. The first row of data becomes the names; a chart counts 9 units for 10.

## Done when
- **F537**: the window asks "Which line holds the names of the columns?", as it does with one empty name, with the right line chosen first; made without touching anything it holds 3 rows and 7. Case 3 the same: 10 units.
- **F538**: a newer file over a source read wrong before: the same question in the window, in a folder's notice and with autopilot; nothing a person arranged on that source (kinds, charts, own columns) is lost when the names come right, or it is said before it happens.
- A line that holds figures where the lines under it hold figures is never taken for names in silence. Files read right today are read the same, cell for cell (`tools/check-floor.mjs`, `check-aswritten`, `check-parts`).

## Take care
A list of years as names (2024, 2025, 2026) over figures; a file with no names at all; one column; names that are numbers of parts; an empty line first; 250,000 rows; the reader in parts beside the reader whole and the Python twin.

## How you work
- Branch `claude/step-ff1` from `main`, on nothing that is not on `main`. Decisions 10196 and 10197, no other number. Two other small steps run beside yours (FF2: merged cells; FF3: the line under a chart by quarter): a line in a file of theirs is asked for through the coordinator.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11; the press or check of your step, red on `main`; the walk's blocks and unit tests of what you touched, side by side, never the whole suite nor the full walk; the rule in full in its reference file and in one line in its rule file; Help in three languages where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points (observation 545). `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- Report in at most ten lines, what is broken, unfinished or not checked first.
Yours: the finding of the names in `templates/ingest.js` and its twin in `engine/ingest/`, the window's question. FF2 reads merged cells in the same file: other functions.
