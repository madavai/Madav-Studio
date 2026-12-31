# Madav Studio

Madav Studio is one place where a person brings data in, builds dashboards on it and presents it as slides. It is for people who work with figures and have to show them to others, on a computer, a tablet or a phone.

The project is built by the Madav way of working. New here? Read the onboarding kit: `docs/onboarding-kit.html` in the repository [madavai/madav-project-template](https://github.com/madavai/madav-project-template).

## What it is

The Studio already exists and works, in another project. Its code grew quickly and is tangled. This project moves it, part by part, into a clean structure, without changing what it does.

**Where it stands:** the move has begun. The old Studio lies here as an unchanged copy, in `old-studio/`. No part has been moved out of it yet, and nothing of the Studio can be used from here yet.

## How to try it

Read the plan: open `docs/status-report.html`. It shows what is built, in which order, and how far it is.

`npm start` runs the small example the project was set up with. The first real part takes its place.

`npm run build` makes the same example into a page for a browser. Then open `dist/main/index.html`: it says "Hello.", in the colours, fonts and sizes of the Madav House theme.

## Where things are

| Folder | What is in it |
|---|---|
| `docs/` | What is built and in which order (`blueprint.md`, `plan/`), what was decided, and the owner's page |
| `docs/reference/` | The details, one page a subject. Its `README.md` lists them |
| `docs/materials/` | What was found while the old Studio was read |
| `packages/` | The parts of the Studio, one folder each. Today an example, and five that are moving: `ground-figures`, how a figure and a date are written, `ground-counting`, totals, periods and rules, `ground-words`, the sentences and the company's look, `ground-sheet`, a table's rules, `ground-switchboard`, the one table of capabilities and where each is switched on |
| `apps/` | What a person runs. Today an example, and the bridge that lets the old Studio's scripts find a part that has moved |
| `design/house-theme/` | The Madav House theme: a copy of the one the project `madavai/madav-house-theme` publishes, never edited here |
| `old-studio/` | The copy of the old Studio. The parts are taken out of it one at a time, and it is removed when it is empty |
| `tools/` | The checks, and the programs that keep the plan and the page |
| `.claude/` | How the agents work here |
