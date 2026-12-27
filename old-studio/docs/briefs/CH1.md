# CH1: the tests that fail by chance or stand red (F564, F594, F595, F606, F270)

Written 25 December 2026 by the coordinator (`session_01R7sWULVF7hVF3YGAeXbYqH`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Why.** A test that is red by chance teaches everybody to look past a red one. Every builder of today ran some of these again, alone, to see whether they were theirs.

**Read**: `AGENTS.md`, `CLAUDE.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with the session above as the coordinator); `docs/briefs/WKC.md`, "The step" (its five rules hold here word for word, but for rule 4, below); `.claude/rules/checks.md`; the five points in `tests/points.json`.

1. **F564**: two budgets of weight that fail by chance (a table added to a slide; a thing on a slide moved by a key). The cause as HF9's builder found it: the activity trail writes a line a minute, and where the clock's minute turns during the step a second line is written and read. The measure stands on a clock that is held, or leaves the trail's line out by name; the ceiling is not raised.
2. **F594**: the walk's block FC1 stops half way on a button that is not there. **F606**: the blocks FX30 and "The studio frame deleted" (D5) are red. For each: run it alone, press the thing by hand, say whether the app or the check is wrong.
3. **F595**: the press of V13 loses a dragged field's drop when the computer is busy. Slow the page down on purpose and find out who loses it: the hand that presses, or the app. A person on a slow computer loses it too if it is the app, and then the app is mended.
4. **F270**: TE2f, one replace in 250,000 rows looks at 23,007 cells where the check allows 20,000. The replace looks at fewer cells; the number allowed stays. DA4g2 as the point says, if it is still so.

**Where the app is wrong you mend it here**, each in a commit of its own, after telling me in two lines what is wrong and in which files. Never a longer wait where a sign can be waited for; never a check that asks less; each one shown red once on a copy where what it guards is broken.

**Done when** each of the five is right alone five times, and five times beside three others with the processor slowed; a table in the pull request says for each what it asked, what it asks now, whose fault it was and what turned it red.

**Branch** `claude/step-ch1`, from `main`. **Beside you**: every step adds blocks to `tools/check-served.js` and words to `tools/points.js`: change only the lines of yours and never move a block. `templates/panel.js` and the editor's panel files are PN2b's (#1294); names, filters and `sources.js` KN1's (#1288). `docs/points.md` stays as `main` has it. Decisions, if any: 10115 to 10117.

**Report**: say the step back in at most ten lines first. A draft pull request from the first push. Before "ready": the ten things of `done.md`, point 11, for whatever you changed in the app (never the whole suite: `docs/briefs/JOIN.md`). A reviewer that did not build it breaks what the tests guard and looks that they turn red; your session ends at the merge.
