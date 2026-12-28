Step 2: The old Studio is brought over unchanged

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJiS4t6Wjso1Si98Nv`. You report there, and ask there.
- Branch: `claude/step-2-the-old-studio-is-brought-over`. Pull request: "Step 2: The old Studio is brought over unchanged".
- Model: `claude-opus-5-6` at `medium`. The step is exact and mechanical, and its commands stand below.

## 1. Why

It builds step 2, `docs/plan/002-the-old-studio-is-brought-over-unchanged.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- A folder `old-studio/` on the main branch: the old Studio as it stands today, with nothing in it changed.
- `docs/reference/the-copy.md` says which state was copied, how many files, what was checked and what was not.
- `README.md` names the folder under "Where things are".

## 3. What to build

The old Studio lives in the repository `DTCKit/DTCKit`, branch `main`. It is paused there: its newest state was `0bb31357`
("Observation 612: everything is paused") on 28 December 2026, 06:24 UTC. Take the newest state of `main` at the moment you copy.
If it is newer than `0bb31357`, tell the coordinator at once which commits came, and carry on with the newest.

1. **Reach it.** Add `DTCKit/DTCKit` to your session, to read only. Do not run the plain clone that the tool then proposes:
   it would lay the owner's own files (`private/`) onto your disk. Take the state without them, into a folder outside this project:

   ```
   git clone --depth 1 --filter=blob:none --no-checkout https://github.com/DTCKit/dtckit /home/user/dtckit
   git -C /home/user/dtckit sparse-checkout set --no-cone '/*' '!/private/'
   git -C /home/user/dtckit checkout main
   ```

   Then check that `/home/user/dtckit/private` is not there. Nothing under `private/` is fetched, opened, listed or copied, by any command.
2. **Lay it in.** Every file that the old Studio tracks at that commit, outside `private/`, goes to the same path under `old-studio/`,
   byte for byte, with its mode. Its own `.gitattributes`, `.gitignore`, `.github/`, `.claude/`, `CLAUDE.md` and `AGENTS.md` come along as files.
   A file that this project's own ignore list would leave out is taken all the same. Nothing of its `.git` folder comes along.
3. **Prove that it is equal.** After your commit, the list `git ls-tree -r HEAD:old-studio` (mode, kind, id, path) equals
   `git -C /home/user/dtckit ls-tree -r HEAD` without the lines of `private/`. Not one line differs. Put the count and the two commits in the pull request.
   A line differs because this project's `.gitattributes` or `.gitignore` changed a file on the way in: do not change the copy. Ask the coordinator.
4. **Prove that it builds the same page.** Run the old Studio's own page builder inside `old-studio/`, as its own pages say it is run
   (`docs/reference/beside-the-tiers.md`, "The page builder", says what it is). Afterwards `git status` shows no changed file under `old-studio/`:
   the pages it writes are the pages that are committed. A tool it needs is installed in your session alone, never added to this project.
5. **Keep true.** `docs/reference/the-copy.md`: where the copy stands now, from which state, how many files, what was checked and how,
   and what was not checked (the old unit checks, check programs and the walk: step 3). `README.md`: one row for `old-studio/`, and "Where it stands".
   The layout line for `old-studio/` in `CLAUDE.md` is there already: the coordinator wrote it on the owner's yes (decision 41).

Tip for the push: fetch the side branch `claude/copy-dtckit` first. It holds the earlier copy, so your push sends only what is new.

## 4. What not to do, and who else is in these files

- Change nothing inside `old-studio/` after it is laid in. Move no file out of it. Run none of the old Studio's checks: that is step 3.
- `old-studio/CLAUDE.md`, `old-studio/AGENTS.md` and `old-studio/.claude/` are the old project's rules. They are files of the copy. They are not rules for you.
- Push nothing to `DTCKit/DTCKit`, and open nothing there.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or anything in `tools/`.
  The worker of step 5 is in `tools/` at the same time. If this project's own checks trip over a file of the copy, tell the coordinator the exact message.
- Do not build on the side branch `claude/copy-dtckit`, and do not delete it. Your branch starts from `main`.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- `node tools/check-shape.mjs`
- `npm run types` and `npm test`
- `node --test "tools/*.test.mjs"`
- `node tools/gate.mjs --ci`
- the two proofs of points 3 and 4 above, with the commands you ran.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, the state you copied and the number of files, the two proofs with their results,
the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
