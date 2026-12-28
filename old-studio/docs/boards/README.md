# The Boards brainstorm: seven topics, one session each

Set up 23 December 2026 at the owner's word: "You are going to act as a coordinator. Can you create worker sessions for each of these
seven topics where I want to brainstorm, so that I don't have to scroll through everything on one single page? You will consolidate all
my decisions and final approvals with those sessions and prepare a detailed plan"; then "Start - Worker sessions should be under your
hierarchy."

- **The coordinator**: `session_01AxkzwbZCKhpMLdj8mUPDFi`. It started the seven sessions, reads each one's file, consolidates the
  owner's decisions into `docs/plan-boards.md` and brings the plan to the owner. It builds nothing.
- **A topic's session** is a capture session (`AGENTS.md`, "Capture session") that speaks with the owner about its one topic. It builds
  nothing, changes no code and starts no worker.
- **Where a session writes**: only its own file in this folder, under "The record", in the owner's words with every choice. Never
  `docs/observations.md`, `docs/handoff.md` or `docs/plan-boards.md` (many sessions change those and they collide); the coordinator
  carries the decisions over.
- **How a session asks**: every choice as a selectable prompt, the recommended option first, each option with what speaks for it and
  against it. The owner asked to be guided and challenged, not agreed with: "Don't just accept everything I say. Act as my advisor and
  guide me."
- **Its branch**: its own, named in its opening message; it commits its file, pushes and opens a draft pull request, and tells the
  coordinator when the owner has settled something or the topic is done. It never merges; the coordinator does.

## What every topic is measured against (the owner, 21 December 2026)

1. Nothing standalone, no work done twice: every capability connects to the others, one record shown on every surface.
2. An end-to-end ecosystem a customer can move to from the tools it uses today, starting small.
3. High value at a very small cost, built to industry standards in the long run; easier, friendlier and with no lock-in.

Also decided for all of them: building blocks first, then each capability as a template on them; Boards is not built until the data
build is finished; what Madav.ai gives (sign-in, a shared store, agents, metering) is taken care of apart from this repository, so a
board's records are kept in this browser until a store is connected; the app costs little or nothing and agent work is what is paid.
The whole record so far: observation 462 in `docs/observations.md`, the plan `docs/plan-boards.md`, the mock
`docs/briefs/mocks/boards-journey.html`.

## The topics

| File | Topic | Its session (started 23 December 2026) | Its branch |
|---|---|---|---|
| `docs/boards/1-boards.md` | Boards, the fourth surface | `session_01AxkzwZWDgEZS32THGrfbBU` | `claude/boards-1-surface` |
| `docs/boards/2-projects.md` | Projects and portfolio | `session_01AxkzwYUEbWJDQqg2E1JTaF` | `claude/boards-2-projects` |
| `docs/boards/3-service-desk.md` | Requests and the service desk | `session_01AxkzwYBYznfNWjEGqrNAmF` | `claude/boards-3-service-desk` |
| `docs/boards/4-people.md` | People and capacity | `session_01AxkzwXv2qQH9kM7ECPatGd` | `claude/boards-4-people` |
| `docs/boards/5-register.md` | Register of what you run | `session_01AxkzwXUH3FxumwG43NBPBF` | `claude/boards-5-register` |
| `docs/boards/6-budget.md` | Budget and forecast | `session_01Axkzwb7gfUuYz68P2YdXhD` | `claude/boards-6-budget` |
| `docs/boards/7-customers.md` | Customers and pipeline | `session_01AxkzwZoyXBufRohqEpCDVk` | `claude/boards-7-customers` |

Beside the seven, a proposal of 24 December 2026, discussed with the owner in the coordinator's own session: `docs/boards/8-living-documents.md`
(**Documents**: written pages whose figures, charts, tables and slides are the Studio's own; the mock `docs/briefs/mocks/living-documents.html`). Its first part, Documents, has a plan: `docs/documents-plan.md`.
Its second part, **Pages**: `docs/boards/9-pages.md`.
