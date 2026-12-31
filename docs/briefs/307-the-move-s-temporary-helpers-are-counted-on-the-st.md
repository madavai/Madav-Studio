Step 307: The move's temporary helpers are counted on the status page

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-307-the-move-s-temporary-helpers-2`. Pull request: "Step 307: The move's temporary helpers are counted on the status page". It holds step 307 alone: the mend of what its first worker left (pull request 111, merged).
- Model: `claude-opus-5-6` at `high`. More than the least, because the owner's page must never show a number that is not true.

## 1. Why

Step 307 was merged and is not as it says: read `docs/plan/307-*.md`, its top and what its reviewer wrote under "Tried", and "What is always true" in `docs/blueprint.md`. The owner's words: `docs/materials/2026-12-30-five-observations.md`, point 3; decision 84: "Both must be zero before the move is called finished."
Read how the first worker built it: `tools/report.mjs`, the page's template, and the tests beside them.

## 2. What the owner will see

- On his status page the number of "cut" names goes down as the old scripts that asked for them move, and can reach 0.
- The numbers of the helpers are those of `main` on the day the page says, and a page with a stale number cannot reach `main`.

## 3. What to build

Where it lands: `tools/` and the made page. Nothing in `packages/`, `apps/`, `old-studio/`.

1. **The count that goes down.** Today the tile counts every name that begins with `cut` on the bridge's list (`apps/bridge/src/names.json`), and a name stays on that list for good. Count instead the "cut" names an old script still asks for (the name's `asks` is not empty), and show beside it, smaller, how many stand on the list in all. On `main` both were the same on 31 December; in the reviewer's trial, with `homeplan.js` taken out, the first went down by two and the second did not. Say in the program's first lines what each number is.
2. **Zero at the end.** With the old folder gone the thin lines read "not counted", and with the bridge gone both tiles leave the page. The blueprint's line says they "stand at zero". Make that true: where `old-studio/templates/` is not there, the thin lines are 0; where the bridge's list is not there, the names are 0; "not counted" is shown only where a file is there and cannot be read. A test for each of the three.
3. **No stale number unseen.** The shape check holds the list of rows that stayed, but not the helpers' numbers, so that a mover's shape check is not red for a page it never touches. Keep that, and close the hole the reviewer found: where a pull request itself changes `docs/status-report.html`, the helpers' numbers on that page must be what its own tree gives, or the shape check is red and says to run `node tools/report.mjs`. A mover never changes that file, so it stays green. Prove both with tests: a papers branch with an old number is red; a move that changes `names.json` and not the page is green.
4. **The same for the other made numbers on that page**, if you find any that can go stale the same way: say which, and close them the same way or name them to the coordinator.

## 4. What not to do, and who else is in these files

- The form of the owner's page stays; only what the tiles count and say changes.
- No older check of `tools/` is changed, removed or skipped. One that turns red is named with the exact line it would need; the reviewer decides. The tests of pull request 111 are older checks now.
- The worker of step 306 adds a number and a page to `tools/report.mjs` and the template beside you: whichever merges second takes `main` in and makes the report anew. Three moves (steps 40, 43 and 44) change `names.json` and `old-studio/templates/`: your counts are of `main` as you last took it in.
- No step file, no status file, no brief, `CLAUDE.md`, `AGENTS.md`. Add no second repository. Subscribe to no pull request. Run no long check by hand.

## 5. The checks

`npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, with their counts. Open `docs/status-report.html` in a browser, wide and as a phone: a picture of the tiles. Show that `old-studio/`, `apps/` and `packages/` are the same trees as `main`'s.

## 6. The report

To the coordinator, in ten lines at most: the pull request; the numbers on `main` (names still asked for, names on the list, thin lines, the two counted apart); what each of the three tests of "zero at the end" shows; how the stale number is caught; what was red and what you did about it; what is unfinished or not checked.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready.
