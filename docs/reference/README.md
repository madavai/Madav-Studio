# How it fits together

The overview of the product as it is today, and the list of its detailed pages. Open one page, the one the work needs.

## The parts and how they work together

The Studio is built in three tiers: what a person comes to do, what stands on a page and acts on it, and the ground nobody sees. Each part uses only what is below it. `docs/blueprint.md`, chapter 3, names them all.
Today the old Studio lies in `old-studio/` as an unchanged copy, and of the new structure only the example of the set-up is here: `apps/main` is what a person runs, and it uses `packages/core` through its front door. The first real parts take their place.

## The pages

| Subject | Page | Open it when |
|---|---|---|
| The framework | `docs/reference/the-framework.md` | Before you place anything new: the three questions, and what "common" and "ground" mean. |
| The rules | `docs/reference/the-rules.md` | Before you build: the rules an agent follows, and which check holds each. |
| Tier 1: the processes | `docs/reference/tier-1-the-processes.md` | When you work on a process or the shell. |
| Tier 2: the layouts | `docs/reference/tier-2-the-layouts.md` | When you work on the free page, the grid or flowing text. |
| Tier 2: the things | `docs/reference/tier-2-the-things.md` | When you work on a thing (text, table, chart, shape, media, controller) or on what every thing wears. With the cards of the right panel and their pictures. |
| Tier 2: the tools | `docs/reference/tier-2-the-tools.md` | When you work on a tool. |
| Tier 3: the ground | `docs/reference/tier-3-the-ground.md` | When you work on a part of the ground. |
| What runs | `docs/reference/what-runs.md` | When you work on the app, the web address or the reader of a downloaded file. |
| How it behaves | `docs/reference/how-it-behaves.md` | To see one action walk through the three tiers. |
| Is everything under something | `docs/reference/is-everything-under-something.md` | To check that an ability has a home. |
| The project it moves into | `docs/reference/the-project-it-moves-into.md` | To see how the blueprint sits in this project. |
| What the reading found | `docs/reference/what-the-reading-found.md` | Before any step of the move: the totals, the knots, what reaches up, what is written twice. |
| What is not in TypeScript | `docs/reference/what-is-not-in-typescript.md` | For what has to become TypeScript, and how much. |
| How the move goes | `docs/reference/how-the-move-goes.md` | Before a step of the move: how a part moves, and what can go wrong. |
| What goes through the bridge | `docs/reference/what-goes-through-the-bridge.md` | Before a script of the old Studio moves: every name it hangs on the shared name, and who asks for it. Made by `node tools/bridge.mjs --write`, never by hand. |
| Beside the tiers | `docs/reference/beside-the-tiers.md` | When you need the page builder, the check programs, the unit checks or the content. |
| What the first reading found | `docs/reference/what-the-first-reading-found.md` | For what the old Studio does not have, and what the first nine readers noticed. |
| The copy, as it stands | `docs/reference/the-copy.md` | Before the copy is touched: where it is, what was checked and what was not. |
| The red checks of the old Studio | `docs/reference/the-red-checks.md` | When a check of the old Studio is red: an entry for each one that is known, and the one command that gives the list again. |
| The old Studio's checks | `docs/reference/the-old-checks.md` | To know what checks there are, what a machine needs to run them, and which test the old rule pages. |
| Checks that hold less | `docs/reference/checks-that-hold-less.md` | When a move is reviewed, and before a check is taken for whole: every old check that is green and sees less than before a move, and how to add one. |
| Where every file goes | `docs/reference/where-every-file-goes.md` | Before a file is moved: one row a file of the old Studio, with its place. Every step that moves something marks its own rows there, and no others. |
| Where a kind of thing is named | `docs/reference/where-a-kind-is-named.md` | Before step 29, or a step that lets a thing say its own kind: every place that names the kinds one by one or asks "slide or dashboard?". |
| What this is, and is not | `docs/reference/what-this-is-and-is-not.md` | To know how far to trust these pages. |

The pages were written on 27 December 2026, before anything was moved. They say what is planned, and what the old Studio holds today. Whoever changes how something works corrects its page in the same pull request.

Beside these pages:

- `docs/materials/reading/`: one page a part, with what the five readers found in every file of the old Studio.
- `docs/materials/readers/`: what is kept of the first nine readers.
- `docs/reference/pictures/`: the pictures these pages show.
