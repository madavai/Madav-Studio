Step 6: TypeScript for a page in a browser

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJM9Pfy2V8BvR8bPLL`. You report there, and ask there.
- Branch: `claude/step-6-typescript-for-a-page-in-a-browser`. Pull request: "Step 6: TypeScript for a page in a browser".
- Model: `claude-opus-5-6` at `high`. More than the least, because every moved part goes through this one build: a fault in it is a fault in all of them.

## 1. Why

It builds step 6, `docs/plan/006-typescript-for-a-page-in-a-browser.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.

## 2. What the owner will see

- A page in a browser, built from the project's TypeScript: the small example of the set-up shows its "Hello." on a page. A picture of it stands in the pull request.
- In his status report, step 6 is done.

## 3. What to build

The tool is decided (decision 46, "take esbuild"): **esbuild, exactly `0.28.2`**, MIT licence. No other tool from outside. If you think another is needed, ask the coordinator first, with its licence.

Where it lands (the skill `add-feature`): the build step stands in `tools/`, beside the project's other programs. What it builds is what runs, in `apps/`. No new part in `packages/`, nothing new at the top.
Read `docs/reference/the-project-it-moves-into.md` ("To be added by this project") and `docs/reference/what-runs.md` first. If they place the page elsewhere than this brief, tell the coordinator before you build.

1. **esbuild at one exact version**: in the root `package.json` under `devDependencies` as `"esbuild": "0.28.2"`, no `^` and no `~`, and in the lock file. Its licence is named in the pull request.
2. **The build step**: `tools/build-page.mjs`, run as `npm run build`. It turns what runs in `apps/`, with the parts it uses by their names, into a page: one HTML file and what it loads.
   The output goes into a folder that is not committed (name it in `.gitignore`). The type check stays `npm run types`: esbuild does not check types.
3. **The proof with the example**: `apps/main` uses `packages/core` through its front door today and says "Hello." in Node. Give it a page that shows the same through the same door, built by the step.
   `npm start` keeps working as it does today. Change of `apps/main` and `packages/core` stays as small as that needs.
4. **The same page on every computer**, as a check that fails without it: the build is run twice, in two different folders, and every file is the same byte for byte;
   and the marks of the built files (their hashes) are compared with a committed list, so that GitHub's machine and yours prove it against each other. No time, no path of the computer and no random name in the output.
5. **The page works**, as a check: opened in the browser that is on the machine (Chromium with its Playwright; do not install another), it shows what the example says, with no error in the console.
   If that check cannot run on GitHub's machine, it runs here, and the pull request says so.
6. **The gate**: the build and its sameness check become one more command in `CHECKS` of `tools/gate.mjs`, well inside its 150 s. Nothing else in that file changes.

No short names for parts (`paths` in `tsconfig.json`, an alias in the build): the guard of the tiers, `tools/check-tiers.mjs`, does not see through them. A part is used by its name, as today.

Keep true: `docs/reference/the-project-it-moves-into.md` (the bundler and "the same build on every computer" move from "To be added" to what the project holds, with the commands), and `README.md` ("how to try it").

## 4. What not to do, and who else is in these files

- Nothing in `old-studio/` is read into the page or changed. The old page builder stays as it is. The bridge to the old shared name is step 7, not yours.
- No part of the Studio is moved or made.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. The line you think `CLAUDE.md` needs ("Build: `npm run build`") is proposed in your report.
- Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/theme.mjs`, `tools/old-checks.mjs`, `tools/check-tiers.mjs` or `tools/memory-check.mjs`.
- The worker of step 3 (`session_01R7sWUJSLgTNCC2QAsKJSm3`) may add one command to `CHECKS` in `tools/gate.mjs` and something to the set-up (`tools/setup.mjs`, the root `package.json`, GitHub's workflow) for the old Studio's checks.
  You meet in `tools/gate.mjs` and maybe in `package.json`: add your own lines only, and merge `main` before you report. If it has not merged by then, say in your report which lines you share.

## 5. The checks

On your last commit, all of them, with their counts in the pull request:

- Your own checks of the build: the same bytes twice, the committed marks, the page in the browser.
- `node tools/check-shape.mjs` and `node tools/check-tiers.mjs`
- `node --test "tools/*.test.mjs"`
- `npm run types` and `npm test`
- `node tools/gate.mjs --ci`
- `node tools/old-checks.mjs`

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, the command, what the page shows, how the sameness is proven and on which machines,
the checks with their counts, what was red and what you did about it, the shared lines, and what is not checked or not finished. The details stand once, in the pull request.
