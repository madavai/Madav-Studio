Step 4: Every file has its place

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJM9Pfy2V8BvR8bPLL`. You report there, and ask there.
- Branch: `claude/step-4-every-file-has-its-place`. Pull request: "Step 4: Every file has its place".
- Model: `claude-fable-5-2` at `medium`. More than the least, because every later step moves files by this list: a wrong row moves a file to the wrong part.

## 1. Why

It builds step 4, `docs/plan/004-every-file-has-its-place.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- Nothing on a screen. In his status report, step 4 is done.
- One page, `docs/reference/where-every-file-goes.md`: for every file of the old Studio, what it does and which part it goes to.

## 3. What to build

Where it lands (the skill `add-feature`): one page in `docs/reference/`. No code, no part, nothing moved.

1. **The list**: `docs/reference/where-every-file-goes.md`, one row a file, in the order of the paths, for every file in `old-studio/` (2,183).
   A row says: the path, what the file does, the part it belongs to, the stretches of it that belong to other parts, and whether it has moved and with which step (today: none has).
   The parts are named as the table "The parts, by tier" of `docs/reference/the-project-it-moves-into.md` names them. A file that goes to no part
   (a check, a tool of the old project, its rule pages, a built page) says where it goes instead, or that it stays behind, in the words of `docs/reference/beside-the-tiers.md` and `what-runs.md`.
2. **It is made from the reading**, `docs/materials/reading/` (43 pages, 366 files read whole at the old Studio's state `1b653ab0`), with `docs/reference/what-the-reading-found.md`.
3. **What changed since the reading is read again, whole**: `docs/reference/the-copy.md` says how they are listed. In `templates/` and `engine/`, 39 files changed and one is new
   (`templates/views/lib/widgets/apiece.js`). New too, and on no page: `madav/` (5 files), `madav.product.json`, and more outside those folders,
   among it 13 files in `tools/`, 14 in `tests/` and `site/madav-connector.js`. Do not trust these counts: list them yourself. Each new file is read and given its place.
   You have no checkout of the old Studio and need none: compare the reading's pages with `old-studio/` as it lies here, or ask the coordinator for the list.
4. **The eight files whose place was not certain** (`docs/reference/what-the-reading-found.md` names them): for each, send the coordinator the question, with the recommended place first
   and what speaks for and against each place. Their rows say "asked" until the answer comes. Carry on with everything else meanwhile.
   The same for any other file whose place you cannot tell.
5. **`docs/reference/README.md` names the page**, and says that every step that moves something marks its own rows there, and no others.

The page will be long. If the shape check's budget for a page refuses it, tell the coordinator before you split it: the step names one page.

Keep true: `docs/reference/the-copy.md` (its part "Newer than the reading"), and `docs/reference/what-the-reading-found.md` where a file was read again and the finding changed.

## 4. What not to do, and who else is in these files

- Nothing is moved, renamed or changed in `old-studio/`. The list moves nothing.
- `docs/materials/reading/` is the owner's material of that day: it is not rewritten. What changed since is written on the new page.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or anything in `tools/`.
- The worker of step 3 (`session_01R7sWUJSLgTNCC2QAsKJSm3`) writes `docs/reference/how-the-move-goes.md`, a new page of the checks that do not pass,
  one line in `docs/reference/README.md` and the row "Not checked" of `docs/reference/the-copy.md`. In those two shared pages, touch only your own lines.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- A count that proves the list whole: the paths on the page against `git ls-files old-studio`, none missing, none twice, none that is not there.
- `node tools/check-shape.mjs`
- `node --test "tools/*.test.mjs"`
- `npm run types` and `npm test`
- `node tools/gate.mjs --ci`
- `node tools/old-checks.mjs`

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, how many rows, how many files were read again and how many are new,
the eight files and what is asked for each, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
