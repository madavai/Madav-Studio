# Handover from the architecture session, 27 December 2026

Handed over by the architecture session (`session_01R7sWUM12kbxW4A6BTXovUQ`). It worked in the old Studio's project, wrote the blueprint with the owner, and built nothing.
This page says what a new session must know that the other files do not say. Read it once, whole, before anything else.
Brought up to date on 28 December 2026, after the set-up. Where things stand now is always in `docs/status.md`.

## What this project is

The Studio already exists and works, in another repository (the old Studio). This project moves it into a clean structure of three tiers, in TypeScript.
It is not written again, and what it does is not changed. The old Studio stays as it is, for reference.

## Where to read what

- `docs/blueprint.md`: what is built and when it is finished, in six chapters. Chapter 3 is one page.
- `docs/reference/`: the details of chapter 3, a page a subject. Their list: `docs/reference/README.md`.
- `docs/decisions.md`: the decisions, 38 of them on 28 December 2026. Three have a page with their reasons in `docs/adr/`.
- `docs/plan/`: the 243 steps, in 11 stages.
- `docs/materials/reading/`: for each part, what five readers found in every file of the old Studio.
- `docs/materials/readers/`: what is kept of an earlier reading by nine readers. Start with its `findings.md`.

## Where things stand

- Nothing is moved. No step after step 1 is agreed: each is a wish until the owner says so.
- This project is set up, as a big project (step 1, done on 28 December 2026).
- The old Studio was copied into this repository on 27 December 2026: the side branch `claude/copy-dtckit`, commit `a4729b9`, the folder `old-studio/`, 2,158 files.
  It is the old Studio at its state `6927204e`. The owner's own files (its folder `private/`) were left out and never opened.
- Checked on the copy: it equals the old Studio file by file, and it builds the same page, byte for byte.
- Not checked on the copy: the old Studio's unit checks, its check programs and its walk in a browser were never run there. Step 3 does that.
- The copy is behind. The old Studio went on after the reading, and may have gone on after the copy. Step 2 takes the copy again from its newest state.
- The folder `old-studio/` carries the old Studio's own `CLAUDE.md`, `AGENTS.md` and `.claude/`. A session that works inside the folder may load them. They are the old project's rules, not this one's.

## The plan in one table

| Stage | Steps | When |
|---|---|---|
| 1. Before the move | 8 | Now |
| 2. The knots are opened | 21 | Next |
| 3. The ground is drawn out | 35 | Next |
| 4. The things are cut and moved | 27 | Next |
| 5. The layouts are cut and moved | 4 | Next |
| 6. The tools are cut and moved | 38 | Next |
| 7. The processes and what runs | 16 | Next |
| 8. What is written twice is made one | 13 | Next |
| 9. The last steps | 55 | Next |
| 10. People move to the new Studio | 5 | Next |
| 11. After the move | 21 | Later |

The steps of stage 1 carry their details. The steps of a later stage get theirs when its turn comes, as the skill `make-blueprint` says.
A step of the move carries its own list: what is taken from the copy, and where it is put.

## How the owner wants the work done

He said these things many times. They hold beside the rulebook.

- Simple words, short, and to the point. One thing at a time. He is not a programmer, and he often writes from a phone.
- "If you don't understand, ask questions. Don't assume." A fact that is missing is checked or asked, never filled in.
- Every choice is a selectable prompt, the advised answer first, each with what speaks for it and against it.
- "Don't want you to say yes to everything I ask": say so when something is not a good idea, and why.
- Nothing is built before he says so.
- When work is handed to other sessions, he wants to see them as sessions of their own, never hidden in the background.
- He is never asked to paste a password, a token or a secret.
- No name of another company's product stands in anything written here.

## What to do first

1. Read `docs/blueprint.md`, this page and `docs/status.md`. Then tell the owner in a few lines what you understood, and what you found missing. He compares it with what he knows.
2. The project is set up already (step 1). Nothing of it is done again.
3. Read chapters 1 and 2 back to him, and show him his page (the skill `status-report`).
4. Wait for his words "I agree with the blueprint. Start building."

## What is known to be weak

- The readers read. They did not press anything in the running Studio.
- The line numbers in the steps are those of the old Studio at the state `1b653ab0`, where the five readers read it. 26 files changed after that and one is new. A row that touches one of them says so.
- The new file names in the steps are proposals. A clearer name is written on the step.
- The 449 check files of the old Studio (stage 9) are known by their name and first line. They were not read whole. Whoever builds such a step reads each file first.
- Of the first reading by nine readers, 7 of 42 pages and 460 of about 3,850 test cases are kept. The rest stood only on those sessions' own machines.
- Nine things of the old Studio are left behind on purpose (decision 22). One of them may still be needed. That would be found late. Five readers of files among them are used by old checks: those checks are left behind with them.
- Stage 10, switching people to the new Studio, was written on 27 December 2026 without a talk with the owner about its details. They are asked before that stage begins.
- The blueprint was reviewed once by the session that made the project template. Its seven points were worked in on the same day.

## Found in the template, and mended

What this session found wrong in the project template on 27 December 2026 (its tests failed as soon as a blueprint was filled in) is mended there and here since 28 December 2026.
