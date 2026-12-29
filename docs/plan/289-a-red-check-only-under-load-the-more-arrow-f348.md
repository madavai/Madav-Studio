# 289. A red check only under load: the More arrow beside an empty Target (F348)

- State: Done
- When: Now
- Agreed: 29 December 2026, "Yes"
- Stage: 2. The knots are opened

## What we agreed

Pressed point `F348`, one click on the More arrow beside an empty Target: the target became 3 and 4 where 1 and 2 are wanted.

It was red when all checks ran side by side, and right in one run alone. The cause is not looked for yet.

It is looked at early, in stage 2, before the editing screen's files are moved around it: a session finds out whether the check is behind or the app counts one click more than once under load.
It mends nothing of the app: a fault of the app becomes a step of its own, read back to the owner.

## Why you want it

A check that is red only when the machine is busy hides a real red one behind it, and may show a fault a slow computer meets.

## Good looks like

- It is known which it is: the check, or the app.
- If it is the check: it stands on `docs/reference/the-red-checks.md` and in `tools/old-red-known.json` with its reason. If it is the app: the fault is written down as a step, with how to see it.
- Nothing that was green turns red (decision 51).

## Ifs and buts

- It is a fault of the app: it is mended in a step of its own, never inside a step that moves something.

## Not included

None.

---

## How we got there

(one short line for each point that mattered, "None." where there was none; nothing is built from this part)

### You asked

28 December 2026: "Write every red check from step 3 as its own step ... so that none lives only in a list." Found by the walkthrough of stage 1.

### Agent understood

A check that is red only beside others. One click counted more than once under load could be the app and not the check: a guess of the walkthrough, not tried. Worth an early look.

### Options and advice

Advised and agreed: early in stage 2, because a real fault is better known before the files around it move.

### Turned down, and why

None.

### Still open

None.

## Reference

The walkthrough of stage 1, on `main` at `fe26dc0`, 28 to 29 December 2026. Follows step 3.

## Tried

29 December 2026, by a reviewer who did not build it. Pull request 76.

The answer: F348 is red beside others because the check is behind. The program that presses the points stands still when another point starts, sends the button's lift late, and the arrow is truly held and counts on.
The code was read (`holdStep`, `old-studio/templates/panel.js`): a step on the press alone, a timer of 400 ms and then every 80 ms, no double count by down and up or by two listeners.
The point alone: right 4 of 4. The pressing program held still 0.5 seconds before each lift: red 3 of 3; 0.3 seconds: right 3 of 3. Beside other points: 4 of 9 red, every lift sent 0.46 to 2.7 seconds after the press.
A true short click on a page slowed 1, 6 and 20 times, and beside 24 and 60 busy programs: counted once 57 of 57.
Found beside it, a fault of the app, not mended: with the browser's own process stopped across a short click for more than about half a second, the figure goes on by 2 or more. It is step 292.
It stands on `docs/reference/the-red-checks.md`, entry 39, and one line was added to `tools/old-red-known.json`, decided in the pull request. Nothing in `old-studio/` changed. Not tried: Windows or Mac, a finger on a screen, other arrows than the Target's.
