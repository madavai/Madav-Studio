# 53. Keeping: move 4 of 4

- State: Done
- When: Next
- Agreed: 29 December 2026, "yes"
- Stage: 3. The ground is drawn out
- Waits for: 52

## What we agreed

One small move for "Keeping and sharing" (`packages/ground-keeping`): 7 files moved. Saving a person's work, on the device and at the store. What each of them does is not changed.

The move list:

1. Take `old-studio/templates/workspace.js`, the rest of the file (about 377 lines): Describes everything a person keeps as one document, for backup and restore. First cut out, each into a file of its own in the old folder, for a later step: lines 88-197 into
`old-studio/templates/workspace.for-apps-studio.js`; lines 235-283 into `old-studio/templates/workspace.for-process-data-source.js`.
   Put into `packages/ground-keeping/src/workspace.ts`.
2. Take `old-studio/templates/join.js`, the whole file (about 326 lines): Joins what two open tabs of the browser changed in the same thing, so neither takes the other's work away, and keeps every tab's copy of what is saved the same.
   Put into `packages/ground-keeping/src/join.ts`.
3. Take `old-studio/templates/versions.js`, the rest of the file (about 182 lines): Keeps earlier versions of a document in the browser's database, sharing the parts that did not change, decides which are kept and for how long, and tells what a save did. Step 39 took stretches
out of this file before: the lines are those of the file as it stands on 2 January 2027. First cut out, each into a file of its own in the old folder, for a later step: lines 108-126 into `old-studio/templates/versions.for-tool-undo.js`.
   Put into `packages/ground-keeping/src/versions.ts`.
4. Take `old-studio/templates/shell/mine.js`, the rest of the file (about 72 lines): Carries a person's own work to the shared store and takes it back on another device: plans, boards, typed figures, and dashboards with their figures. First cut out, each into a file of its own
in the old folder, for a later step: lines 22-143 into `old-studio/templates/shell/mine.for-process-dashboard.js`.
   Put into `packages/ground-keeping/src/mine.ts`.
5. Take `old-studio/templates/unsaved.js`, the rest of the file (about 67 lines): Keeps on the device what was typed and not saved yet, and does it again when the page is opened next. Step 44 took stretches out of this file before: the lines are those of the file as it was read.
   Put into `packages/ground-keeping/src/unsaved.ts`.
6. Take `old-studio/templates/leftas.js`, the whole file (about 39 lines): Remembers on this device how each dashboard was left (filters, tab, saved view, controllers), so that it opens that way next time.
   Put into `packages/ground-keeping/src/leftas.ts`.
7. Take `old-studio/templates/dbopen.js`, the whole file (about 22 lines): The one place that opens the browser's own database, for everything the app keeps there.
   Put into `packages/ground-keeping/src/dbopen.ts`.

"The rest of the file" is what is left once the stretches of other parts are cut out. Those stretches stay in the old folder, each as a file of its own, until their own steps. The line numbers are from the reading. The new names are proposals: a clearer name is written on this
step.

## Why you want it

So that everything about "Keeping and sharing" has one home, can be understood alone, and can be changed without touching the rest.

## Good looks like

- Every row of the list stands at its new place.
- Each new file is TypeScript, with its types.
- The old folder no longer holds what moved.
- None of the new files uses anything of a higher tier.
- The part is used only through its front door.
- You open the Studio and it behaves as before. The step's checks pass (`docs/reference/how-the-move-goes.md`, "Which checks, and when").
- `docs/reference/where-every-file-goes.md` shows these rows as moved.

## Ifs and buts

- A stretch cannot be cut out without changing what the app does: it stays where it is, and the reason is written on this step.
- Something it needs has not moved yet: that stays in the old folder and is reached through the bridge.
- A check that passed before fails after the move: the step is not accepted. The check is never changed by whoever builds.
- A row of the list turns out to be wrong (the place, or the lines): nothing is moved on a guess. The question goes to the coordinator, the recommended answer first.

## Not included

Anything that is not a row of the list. Making one what is written twice (stage 8). Any new ability. Any change to what a person sees.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One small move: the rows of the list are taken from the copy and put at their new place as they are, not written again.

### Options and advice

None.

### Rows that stay (2 January 2027, the first of three pull requests: none for the work on checks; the reason read by the reviewer)

- Row 2 (`join.js`), in part: one line, which makes the rule once for the page and hangs it. Hung by the bridge, the rule would have to go into a downloaded presentation, which never had it. With step 144, whose `views/home.js` is the last that asks for it.
- Row 5 (`unsaved.js`), in part: the two listeners of the page hidden and going away, and what runs as the script loads. They hear the browser. With step 144, whose `views/home.js` is the last that asks for it.
- Row 6 (`leftas.js`), in part: a person's presses counted, and the line that makes it and hangs it. They hear the page and name its two stores. With step 139, whose `kpihost.js` and `heads.js` are the last that ask for it.
- Row 7 (`dbopen.js`), in part: one line, which hands over the browser's database and hangs the opener. With step 144 (`shell/settings.js`, `shell/views.js`). `ingest.js` asks for it too, and no step takes the rest of that file.
- Row 1 (`workspace.js`), in part: the head and who sets it, the seam on the browser's store, and the reading, giving, writing and adding of the document in their order; they hear the browser, write its store and set what the page reads.
  With step 145, whose `shell/archive.js` is the last that asks; before it step 143 takes the home's folders (lines 53-165 today) and step 134 the rule for unused sources (lines 171-219).
- Row 3 (`versions.js`), in part: the lines that make the versions and hang them, and the seven that hand on to step 39's made script; they are handed the page, its clock and its store.
  With step 136, whose `shell/versions.js` is the last that asks; before it step 102 takes what a save did, as values and in words (`made`, `said`, lines 29-47), which is another part's.
- Row 4 (`shell/mine.js`), in part: every call of the store, the waiting and the running state, which are the sending. With step 145, beside the sending of `shell/shared.js`; before it step 137 takes the dashboards (lines 27-148).

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 3 of the plan: The ground is drawn out. What the reading found for this part, file by file: `docs/materials/reading/ground-keeping.md`. This is move 4 of 4 for this part.

## Tried

- 2 January 2027, the reviewer of pull request 178 (`session_01R7sWUJp9N4oWToucKqSXFk`), who did not build it: **step 53 signed for its first part, row 2 in part**, on `185be34`; merged as `19567ef`. The step is Done only when all three are merged.
  The moved rule compared with the old one on 685,000 questions and 9,755 stories, none differs; 14 faults laid in, each seen; two tabs of two builds both ways, with a database and without, as on `main`; both downloaded files byte for byte.
  A nudge 29,773 and Undo 28,388 as before; 119 script files, 86 `cut` names, 0.04 KB less before the first screen. Two older checks behind; no check holds less. The old fault of step 326 is the same in both, and its test turns red when mended. Not tried: another browser, two devices, the full walk.
- 2 January 2027, the reviewer of pull request 184 (`session_01R7sWULqpNCPfbpmrXPkzsh`), who did not build it: **step 53 signed for its second part, rows 5, 6 and 7, each in part**, on `0795923`; merged as `92a6fed`. The step is Done only with its third pull request.
  Old lines beside new: typed words 808,583 stories, a dashboard left 16,661, the database opened 5,553; none differs. A page closed in mid-typing, 80 runs in a browser, `main` and this build in all four pairings: every word came back.
  The print of the code changes once (`90e512ae1f` to `81a52c7bfa`): seven openings in turn, each build makes its 33 answers once and finds them again, the same values and words; neither takes the other's. The mark of the rules is `main`'s.
  The database there, missing, refused, stuck: the same element by element. The downloaded dashboard is `main`'s byte for byte; the presentation is 56 bytes more, and `PORTAL.leftAs` is asked 0 times there.
  A nudge 29,773 and Undo 28,388 as on `main`; 119 script files, 88 `cut` names, 1.85 KB more before the first screen; `npm test` 1,124 of 1,124. Four older checks behind; none holds less with their lines in.
  Reviewer's own: a test for whose the words were as a page goes away, which no test held; the worker closed four more such gaps. The old fault of step 334 shown on both builds. Not tried: another browser, a private window, two devices, the walk, 25 old check programs (the worker ran them).
- 2 January 2027, the reviewer of pull request 197 (`session_01R7sWUMuCYDDNbkKSqb22Zm`), who did not build it: **step 53 signed for its third and last part, rows 1, 3 and 4, each in part**, on `00cc17d`; merged as `8077d76`. With it the step is Done.
  Whole old files beside new, every asking written down with its turn: a person's own work carried 180,000 stories, the workspace 36,000, earlier versions 45,000 in three time zones; none differs. Of 35 faults laid in, 32 were seen there.
  In a browser, two builds on one address, all four orders: a backup and five other documents restored; 250,000 rows saved, a save stopped at each of five writings with nothing half kept; a version brought back;
  the shelf with 7 and 30 days; folders in two open tabs; a person's work on two devices of two builds. None differs. `mineOne`, the one place with new lines, keeps the order and the waiting point of every call. `write` of `workspace.js` is unchanged to the letter.
  Both marks are `main`'s; 119 script files, 92 `cut` names; a nudge 29,773 and its Undo 28,388; 6,366.30 KB. The downloaded dashboard is `main`'s byte for byte; the presentation is 710 bytes more.
  Older checks: 13 files, all "check behind"; `test_workspace.py` 52 to 58 holds less (on the list since step 50). Five kept tests are the reviewer's own. Not tried: another browser, two real devices, a real drive, the full walk. In full: pull request 197.
