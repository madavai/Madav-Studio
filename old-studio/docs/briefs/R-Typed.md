# R-Typed: a figure you type is read as you meant it (F443, F449)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; observation 583 in `docs/observations.md` (the owner's answer); decision 9927 in `docs/reference/chart-panel.md`, which it replaces for English; `.claude/rules/filters.md` and `chart-panel.md`.

## What is wrong today
1. **F443**: 1.000 typed in a filter's At least reads 1 in English and 1,000 in French and Spanish; a goal reads 185.000 as 185,000 in every language. The owner, asked what 1.000 means in English: **"One"**.
2. **F449**: a rule's figure typed as 900000 was not read back in 3 of 4 runs side by side, green alone: nobody has told apart whether the app loses a figure under load or the check is behind.

## Done when
- **One rule for every figure typed in a panel** (`typed` in `templates/panel.js`), by the language alone, never by the field:

| Typed | English | French, Spanish |
|---|---|---|
| 1.000 | 1 | 1,000 |
| 185.000 | 185 | 185,000 |
| 1.125 | 1.125 (1.13 where the field keeps two decimals) | 1,125 |
| 185,000 | 185,000 | 185,000 |
| 0.750 | 0.75 | 0.75 |
| 1.234.567 and 1.234,5 | 1,234,567 and 1,234.5, as on `main` | the same |
| 200m, 1.5k, 90%, -5 | as on `main` | as on `main` |

- **The field shows how the figure was read**, while it is typed and once it is left (the coordinator's choice, so that a goal typed as 185.000 that becomes 185 is seen at once).
- **A goal kept from before keeps its figure**: opened, saved, in the downloaded page and after a newer file.
- Everywhere such a figure is typed: a goal, a target, a limit, a filter's two ends on a dashboard, a slide and a sheet, Colour by value, a chart's options, a living block's target.
- **F449**: told apart, with the proof: the app is mended if it loses a typed figure (a field left before it was heard, two changes in one moment), else the check is named as behind for the reviewer.

## Take care
The presses and checks of F233, F137 and F434 hold the older rule: they are not changed by you; name each under its own heading, your reviewer decides with the owner's word (observation 583). A cell of a sheet and a file have readers of their own, untouched. The arrows beside a field, and a figure pasted.

Yours: `typed`, `large`, `num` in `templates/panel.js`; the ends in `templates/filterways.js` (about 14 to 34); the words in Help that say how a figure is typed.

## How you work
- Branch `claude/step-r-typed` from `main`, on nothing that is not on `main`. Decisions 10226 to 10228, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched), side by side, never the whole suite, every finished point or the full walk: those are the group's one run; the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
