# 289. A red check only under load: the More arrow beside an empty Target (F348)

- State: Wish
- When: Next
- Stage: 9. The last steps

## What we agreed

(not agreed yet: read back to the owner when its stage comes)

Pressed point `F348`, one click on the More arrow beside an empty Target: the target became 3 and 4 where 1 and 2 are wanted.

It was red when all checks ran side by side, and right in one run alone. The cause is not looked for yet.

It is found out whether the check is behind or the app is wrong under load, and it is mended or listed with its reason.

## Why you want it

A check that is red only when the machine is busy hides a real red one behind it, and may show a fault a slow computer meets.

## Good looks like

- It is known which it is: the check, or the app.
- A full run does not show it red, or it stands on `docs/reference/the-red-checks.md` and in `tools/old-red-known.json` with its reason.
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

Advised: with the other checks red only under load, in stage 9.

### Turned down, and why

None.

### Still open

Whether the owner wants it, and when.

## Reference

The walkthrough of stage 1, on `main` at `fe26dc0`, 28 to 29 December 2026. Follows step 3.

## Tried

None.
