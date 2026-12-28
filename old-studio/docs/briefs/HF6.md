# HF6: nothing made on a slide is lost (the worker's brief)

Written 24 December 2026 by the coordinator (`session_01R7sWUN567ep99oRKbi2Sra`). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it. It is one of the fixes for wrong figures and lost work, which merge first.

## Read, in this order
`AGENTS.md`, `CLAUDE.md`; `docs/handoff.md`, sections 3 and 6 (never edit it); `docs/briefs/dive/done.md` whole; `docs/briefs/TEN.md`, "How every one of the ten works" (it holds for you, with this session as the coordinator); `docs/briefs/REVIEW.md` (how your step is reviewed, point 8, the Help, with it); `docs/briefs/hunt-c-found.md`, finds C-1, C-3, C-4, C-5 with their exact steps; the four points in `tests/points.json`; `.claude/rules/editor.md`, `.claude/rules/canvas.md` and the parts of their references you change.

## The four points, all in how a slide's editing screen keeps what is made
| Point | Today | Done when |
|---|---|---|
| **F343** | A text typed, a shape drawn and moved, then the page loaded again or the tab shut within half a second: gone. While one types steadily nothing is kept until a pause of half a second | Nothing typed or made is lost at any moment: it is kept as the page is hidden, left or closed, as a sheet's typing is (F23 is the model: its keeper writes as the browser hides or shuts the page). Twelve seconds of steady typing, then a reload: every letter there |
| **F426** | A slide's Undo is greyed once another slide was opened in the strip | Undo after leaving a slide and coming back: the last act first, one step each; Redo the same; also after Done and Edit again in the same visit |
| **F425** | A thing cut or copied on one slide cannot be pasted on another slide of the presentation; a thing that was cut is gone for good | What was cut or copied is pasted on any slide of the presentation, where it stood; a cut is never lost: Undo on the slide it left brings it back |
| **F418** | One slide open in its editing screen in two tabs: the tab that changes something last writes its whole slide over the other's, and a new slide made in one is dropped (9 become 10, not 11) | The other tab's work is taken in, or the later tab is told and asked before it writes; never a silent loss; a slide made in either tab stays. F54 says it for a sheet: one way for both |

Each "Done when" is followed to its ends (`done.md`, point 2): after Save, leaving and a true reload; in the show, the downloaded page and the presentation file; after Undo and Redo; with a large presentation (200 slides) and a slow device (the browser's throttle); on a phone with a finger.

## Where the causes are said to live (check before you trust it)
`templates/editor/head.js`: `keep()` (a slide is kept 400 ms after the last change, each key starts the wait again, nothing is written as the page is hidden or left), `SL.keep`, `E.clip`, `CARRY` (the Undo line is carried to the same slide alone); `templates/editor/steps.js`; the slides' store in `templates/shell/`. Mend each cause where it lives, one rule for one thing; where a sheet already has the rule (F23, F54), ask that rule, never write a second.

## Hold with care
- **No keystroke may cost more.** Keeping as the page is hidden must not make typing slow: measure the time of a key on a slide of 200 things before and after, and write both into the pull request. The budgets (`tests/test_budgets.py`) stay under their ceilings.
- **Nothing a person has today is taken away**: copy and paste on the same slide, the strip's own copy of whole slides, Undo of deleting, duplicating and dragging slides.
- Others work near you tonight: PN1b in `templates/editor/panel.js`, `pane.js` and beside; S17-Fb (#1153) in the layouts. Keep to your files; take `main` in after each merge that touches them and look for your names.

## Your branch and numbers
Branch `claude/s17-hf6`, from `main`. Decisions 6060 to 6069. Nothing from outside; no other program's code, look or words.

## Report
Say the step back first, in at most ten lines, with what is unclear (`send_message` to `session_01R7sWUJxzv3SQJYGZJe99ac`, the coordinator since 25 December, about 02:15 UTC). A draft pull request from the first push with "Where this stands". Each point gets a press kept for good, red on `main` and green on your head (of `tests/points.json` you write your points' `press` alone). Before "ready": the ten things of `done.md`, point 11, the walk's blocks of every file touched, the whole unit suite with the budgets once on the last head (a fix of this kind waits for it), the Help's entry or its reason in `tests/help_steps.json`, how the owner can check each point in the app's own button names. Never the full walk. A reviewer that did not build it presses every point; your session ends at the merge.
