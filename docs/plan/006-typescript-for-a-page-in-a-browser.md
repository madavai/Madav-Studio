# 6. TypeScript for a page in a browser

- State: Approved
- When: Now
- Agreed: 28 December 2026, "I agree with the blueprint. Start building."
- Approved: 28 December 2026, "Approve all ten"
- Stage: 1. Before the move
- Waits for: 1

## What we agreed

The template runs TypeScript without a page. The Studio is a page in a browser. One build step is added that turns the TypeScript parts into the page.

## Why you want it

Every moved part is TypeScript, and the Studio is a page. Without this step no moved part can be shown.

## Good looks like

- A TypeScript part is put into the page and works there.
- The page is the same on every computer.
- Any tool taken from outside is free-licensed, named and held at one exact version.

## Ifs and buts

- A tool from outside would be needed: it is named to the owner with its licence before it is taken.
- The built page differs between two computers: the step is not done.

## Not included

None.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

27 December 2026: "Finish, then convert". 27 December 2026: "Madav-Studio is home". 27 December 2026: "Yes, this way" (one part at a time, checked after each, the ground first). 27 December 2026: "Smaller cards" (each step carries its own exact list: what is taken from the copy,
and where it is put).

### Agent understood

One step of moving the Studio that exists into the new structure.

### Options and advice

None.

### Turned down, and why

None.

### Still open

None.

## Reference

`docs/blueprint.md`, chapter 3. The details: `docs/reference/`. Stage 1 of the plan: Before the move.

## Tried

28 December 2026, by a reviewer who did not build it. Pull request 31.

A fresh copy of the project was installed and built with `npm run build`, and `dist/main/index.html` was opened in Chromium, in light, in dark and at phone width. It says "Hello." and the console is empty.
The page gets the word from `packages/core` by its name, through its front door, and `npm start` still says "Hello.". A second part, put in for the test, reached the page too.
Two fresh copies, in folders of different depth, gave the same bytes, and both match the marks written down in `tools/page-marks.txt`. GitHub's machine built the same marks.
Each fault put in on purpose was refused: a time, a date, the folder's path, a random file name, a changed part and a changed page without new marks.
esbuild, MIT, stands as `0.28.2` in `package.json` and the lock file, without `^` or `~`. With `^` put in front, the check refuses it. Nothing else from outside came with it but its own binaries.
The owner named the tool before it was taken (decision 46).
The project's checks all passed: the shape check, the guard of the tiers, the tools' tests 110 of 110, the types, `npm test` 2 of 2, the gate in 1.2 seconds.
To know: only Linux was tried. The check that opens the page in a browser runs where a browser is, not on GitHub's machine.
