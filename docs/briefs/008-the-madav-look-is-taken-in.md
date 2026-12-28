Step 8: The Madav look is taken in

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJM9Pfy2V8BvR8bPLL`. You report there, and ask there.
- Branch: `claude/step-8-the-madav-look-is-taken-in`. Pull request: "Step 8: The Madav look is taken in".
- Model: `claude-opus-5-6` at `medium`.

## 1. Why

It builds step 8, `docs/plan/008-the-madav-look-is-taken-in.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- The Madav House theme is in the project, in `design/house-theme/`, as its home publishes it.
- The one page the project has today (`npm run build`, then `dist/main/index.html`) takes its colours, fonts and sizes from the theme. A picture of it before and after stands in the pull request.
- In his status report, step 8 is done.

## 3. What to build

Follow the skill `update-theme`, steps 1, 2, 5 and 6. Steps 3 and 4 of that skill are the coordinator's: you report, you do not write `CLAUDE.md` and you do not speak to the owner.

1. **Get the theme from its home**: add the repository `madavai/madav-house-theme` to your session to read (`add_repo`), and take its `main`.
   If you cannot reach it, tell the coordinator and stop: the look is never rebuilt from memory, and nothing is taken from `old-studio/themes/`.
2. **Take it in**: `node tools/theme.mjs --from <that checkout>`. It fills `design/house-theme/` and lists what it took. Never change a file there by hand.
   Prove "byte for byte": every file of `design/house-theme/` against the checkout, by its mark, with the commit of the theme you took.
3. **Its licence** stands beside it as the theme's home gives it, with the licences of its fonts and pictures. Name each in the pull request. One that is missing or not free: tell the coordinator, and do not take that file in.
4. **The screens**: the project has one today, the page of `apps/main` that step 6 built (`tools/build-page.mjs`). Let it take its look from the theme, as the theme's own page says a screen does.
   The built page changes, so write its marks anew (`node tools/build-page.mjs --write-marks`) and say so in the pull request.
5. **The check that refuses a colour written by hand** (`tools/theme.mjs`, run by the shape check) must know where the screens are. It reads "Screens" in the settings of `CLAUDE.md`, which you may not edit.
   Find out exactly what that line must say for today's screen, and for the screens to come (`apps/*`, `packages/*`), and report the two lines for `CLAUDE.md` word for word:
   "The House theme: <its date>" and "Screens: <what the check needs>". `old-studio/` is no screen for that check: it holds the old look until its parts move.
   Show that the check works with those lines: in a copy of your own with the lines written in, a colour written by hand in the page is refused, and the theme's own values pass.

Keep true: `docs/reference/the-project-it-moves-into.md` (what the project holds), and `README.md` if it says how the page looks or where the theme is.

## 4. What not to do, and who else is in these files

- `old-studio/` is not changed. Its `themes/house.json` stays behind (decision 50), and the old page builder reads it until it is replaced.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`.
- Do not edit `tools/theme.mjs`, `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/old-checks.mjs`, `tools/check-tiers.mjs` or `tools/memory-check.mjs`. If `tools/theme.mjs` cannot take the theme in as it is, tell the coordinator: it is the template's to mend.
- No part of the Studio is moved or made, and no new package from outside is taken.
- The worker of step 3 (`session_01R7sWUJSLgTNCC2QAsKJSm3`) may add one command to `CHECKS` in `tools/gate.mjs` and something to the set-up. You do not need those files. You may meet in `tools/page-marks.txt` with nobody today.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- The theme byte for byte against its home.
- `node tools/build-page.mjs --check`, and the page in the browser that is on the machine: a picture, and no error in the console.
- `node tools/check-shape.mjs` and `node tools/check-tiers.mjs`
- `node --test "tools/*.test.mjs"`
- `npm run types` and `npm test`
- `node tools/gate.mjs --ci`
- `node tools/old-checks.mjs`

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, the theme's date and commit, what was taken (values, fonts, pictures) with their licences,
the two lines for `CLAUDE.md` word for word, the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
