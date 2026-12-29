@AGENTS.md

# Madav Studio

What we build, and in which order: `docs/blueprint.md`. It says where each thing the owner says is written down.

## This project's settings

- The owner's first name: Chaithru
- Status file: `docs/status.md`
- One status file for each build at work, never one a handover. A coordinator the owner gives another build makes its own before anything else: `docs/status-<build>.md`, with the parts of `docs/status.md`.
- The page the owner reads, his blueprint and his status report: `docs/status-report.html`, made by `node tools/report.mjs`. Its link stands in the status file. What he asks to read on a page: `docs/pages/`, made with the first one.
- A coordinator writes only its own build's status file and reads the others. A session with no build reads them all. A build that is finished moves its file into `docs/history/`.
- The plan: `docs/plan/`, a small file for each numbered step, never anywhere else, a session's own memory included. Where the rulebook says observation, it means a step.
- Where a build stops: when every line of "It is finished when" in `docs/blueprint.md` holds. Not set there: it goes on until the owner says so.
- A round is ten steps Done. The owner gets one list to try, and building carries on without waiting for his answer.
- Decisions: `docs/decisions.md`, a line each; a big one has a page with its reasons in `docs/adr/`. At the end of a long discussion, write down what was agreed without being asked (the skill `record-decision`).
- What the owner gives (screenshots, examples, files): `docs/materials/`. What is always true: `docs/blueprint.md`, chapter 3; every worker reads it.
- Project type: product of several parts
- A part's shape: `CLAUDE.md`, `package.json`, `src/`, `test/`
- The House theme: 28 December 2026
- Screens: `apps/*/src/**`, `packages/*/src/**`
- Who reviews a pull request: the `reviewer` role
- Workers at once: 5. Work that one session can do needs no coordinator, worker or brief: a direct session talks to the owner and builds it.
- Before a worker is started, its brief is written with the skill `write-brief`: it says how the start names the step by its number, the branch and the role.
- A coordinator's model: the same as the coordinator it takes over from.
- A worker's model: `claude-opus-5-6` at `medium` or higher, never less. The harder the step, the higher the effort, or `claude-fable-5-2` at `medium`: the coordinator chooses, and the brief says which and why.
- The link where the owner tries the app: https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
- Going live, where real users see it: only on the owner's yes, each time. What puts it live (a merge, a command): nothing yet

## Commands

- Targeted checks for one change: `npm run types`, then `node --test "<part>/test/*.test.ts"`
- Try it: `npm start`
- The full walk: GitHub, Actions, "full walk", Run workflow
- Build: `npm run build`
- Publish: (not set)
- The shape check: `node tools/check-shape.mjs`
- What is built next: `node tools/plan.mjs --next`
- The owner's page: `node tools/report.mjs`, after every step (the skill `status-report`)
- Set-up: `node tools/setup.mjs` (runs by itself when a session starts)
- The gate: `node tools/gate.mjs` (runs by itself when a session is about to finish)

## Where things are

The layout. One line a part: its path in backticks, then what it is for. `packages/*` means every folder inside is a part.
The shape check holds the project to it: nothing new at the top, and every part in its shape.

- `packages/*`: one job a part, used by others only by its name, through `src/index.ts`. The first word of its name is its tier:
  `process-` what a person comes to do, `layout-` where things stand, `object-` what is put on a page, `tool-` what acts on it, `ground-` what nobody sees. A part uses only what is below it (`docs/reference/the-framework.md`).
- `apps/*`: what a person or a machine runs (a page, a server, a phone app). It puts packages together.
- `old-studio/`: the copy of the old Studio, which the parts are taken out of one at a time. It keeps its own shape and its own rule pages, which are not this project's. Removed when it is empty.
- Each part's own `CLAUDE.md` holds the rules for that part alone. It is read when the part is worked on.
- `docs/reference/`: the details, one page a subject. A page is opened only when the work needs it (the skill `reference-pages`).

## Project rules

- Stability comes first: nothing is proposed or built that puts it at risk, and a proposal to the owner names its risk in detail.
- The plan is followed in its order. A fault found on the way becomes a step for after the move, unless it is highly critical.
- Every pull request is tested and reviewed at full strength, with no exception.
- The long checks are GitHub's: no session runs the unit checks or the full walk by hand.
- One part a brief, never two. A worker's notes go into a file of its own.
- The owner is written to slowly, in a few plain lines, only when a step is merged or a decision is his.
- The rules of the move in full: `docs/reference/how-the-move-goes.md`, "The owner's rules for the move".

## Instruction files

- This file and `AGENTS.md` are locked: a change to either asks the owner first. A worker proposes a rule to its coordinator.
- Add a line to this file only when the same mistake happened twice. Never what can be read from the code.
- A rule says what holds now. Its date, the owner's words and the reason go into `docs/decisions.md`.
- A rule for one part of the project goes into that part's own `CLAUDE.md`, where the layout gives it one. The locks above are not for it: who changes the part keeps it true.
- A rule for files in several places goes in `.claude/rules/<subject>.md`, with `paths:` naming the files it is for.
- Name a rule file by its subject, never by the step that built it. One short line a rule.
- The sizes are held by the shape check. A file that grows past its budget is split, not squeezed into longer lines.
- When compacting, keep the list of changed files and the commands of the checks.
