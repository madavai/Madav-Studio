Step 7: The bridge to the old shared name

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJM9Pfy2V8BvR8bPLL`. You report there, and ask there.
- Branch: `claude/step-7-the-bridge-to-the-old-shared-name`. Pull request: "Step 7: The bridge to the old shared name".
- Model: `claude-fable-5-2` at `medium`. More than the least, because every part that moves answers through the bridge: if it carries a name wrongly, the half-moved Studio breaks where no check of the new part looks.

## 1. Why

It builds step 7, `docs/plan/007-the-bridge-to-the-old-shared-name.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- Nothing on a screen: the old Studio's page looks and works as before. In his status report, step 7 is done.
- A list he can open: what still goes through the bridge. It is long today and shrinks with every part that moves.

## 3. What to build

What the old shared name is: in the old Studio every script hangs its functions on one object of the page, `window.PORTAL` (`old-studio/templates/`, e.g. `window.PORTAL = window.PORTAL || {}`), and calls the others through it.
Read `docs/reference/the-rules.md` ("A part names what it uses"), `docs/reference/how-the-move-goes.md` ("How one part moves", row 4) and `docs/reference/what-runs.md` first. Where they say otherwise than this brief, tell the coordinator before you build.

Where it lands (the skill `add-feature`): the bridge looks down at every part, so it is no part of a tier. It belongs to what runs, in `apps/`, or to the build in `tools/`.
Say in your first message to the coordinator where you put it and why, the recommended place first, and carry on with the recommended place. No new folder at the top; a new folder in `apps/` has the shape of a part.

1. **The list of what existed**: every name the old scripts hang on the shared name, read from `old-studio/templates/` by a program, never typed: the name, the file that offers it, the files that ask for it.
   It is made anew by a command, and a check fails when the committed list is behind the copy. This is the list "what still goes through the bridge".
2. **The bridge**: a moved part offers its functions through its front door (`src/index.ts`), by its name. The bridge hangs them on the old shared name, under the names they had, so an old script that has not moved finds them exactly as before.
   The moved part itself never reads or writes the shared name: only the bridge does.
3. **It only carries what existed**: a name that is not on the list is refused, with a sentence that names it. So is a moved part that does not offer a name the old scripts still ask of it: the build fails and says which name, and who asks.
4. **It is seen shrinking**: when no old script asks for a name any more, the list says so, and the bridge no longer carries it. A count stands at the top of the list: how many names, how many still asked for.
5. **Into the page**: the old page is built by the old page builder (`python3 -m engine build` in `old-studio/`), the new parts by `tools/build-page.mjs` (esbuild 0.28.2, step 6). Show how a moved part's built file comes into the old page before the scripts that ask for it.
   Nothing in `old-studio/` is changed in this step unless it cannot be done otherwise; then ask the coordinator first, and name the file and the lines.
6. **The proof**: no part has moved yet. Prove the bridge with a part made for the test alone, inside the test's own folder and never in `packages/`: an old-style script that asks the shared name for a name on the list, and a TypeScript file that offers it.
   Checks that fail without the bridge: the old script gets the moved function and the same answer as before; a name not on the list is refused; a name asked for and not offered fails the build and says which; a name nobody asks for is dropped.
   If one real, tiny name of the ground can be carried without moving its file, show it in the old page in the browser that is on the machine, with no error in the console. If not, say why.

Keep true: `docs/reference/the-project-it-moves-into.md` (the bridge moves from "To be added" to what the project holds, with its commands), `docs/reference/how-the-move-goes.md` (row 4: how a step puts its part on the bridge and takes its names off the old file), and `README.md` if it is made untrue.

## 4. What not to do, and who else is in these files

- The bridge is not a place for new code: it holds no function of the Studio, only the carrying.
- No part of the Studio is moved, and no file of `old-studio/` is converted.
- No short names for parts (`paths` in `tsconfig.json`, an alias in the build): the guard of the tiers does not see through them. `node tools/check-tiers.mjs` must still pass, and must still see what the bridge uses.
- No new package from outside.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. A command you think `CLAUDE.md` needs is proposed in your report.
- Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/theme.mjs`, `tools/old-checks.mjs`, `tools/check-tiers.mjs` or `tools/memory-check.mjs`.
- The worker of step 3 (`session_01R7sWUJSLgTNCC2QAsKJSm3`) may add one command to `CHECKS` in `tools/gate.mjs` and something to the set-up. If you add a command there too, add your own line only, and merge `main` before you report.
  A change of the built page of `apps/main` needs `node tools/build-page.mjs --write-marks`; step 8 will change that page after you. Leave that page as it is if you can.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- Your own checks of the bridge and of its list.
- The old page still builds the same: `python3 -m engine build` in `old-studio/`, and `git status` shows no change.
- `node tools/build-page.mjs --check`
- `node tools/check-shape.mjs` and `node tools/check-tiers.mjs`
- `node --test "tools/*.test.mjs"`
- `npm run types` and `npm test`
- `node tools/gate.mjs --ci`
- `node tools/old-checks.mjs`

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, where the bridge stands, how many names are on the list and how they were read, how a moving step uses it,
the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
