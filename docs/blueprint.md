# Blueprint

> What we build, and in which order: six chapters, the same in every project. The procedure is the skill `make-blueprint`.
> Each chapter says what it is about, what to write there, and what belongs elsewhere. Those lines (they begin with ">") stay when the chapter is filled in.
> The owner reads it all as one page, `docs/status-report.html`. Chapters 1 to 3 are written here, in his words. Chapters 4 to 6 are kept in the places they name, and nothing is written under them here.

## 1. What it is

> **What it is about.** The idea: what we build, who will use it, and what gets better for them.
> **Write here.** One to three sentences. Then two short lines: **Who uses it**, and **Why**, the problem it takes away.
> **Not here.** What it can do goes to chapter 2, how it is built to chapter 3, single wishes to chapter 5.

Madav Studio is one place where a person brings data in, builds dashboards on it and presents it as slides.
It already exists and works, but it grew quickly and its code is tangled.
This project moves it into a clean structure of three tiers, in TypeScript, without writing it again and without changing what it does.

**Who uses it:** people who work with figures and have to show them to others, on a computer, a tablet or a phone.
**Why:** today a change in one place breaks another, and the same thing is built twice. In the new structure each part can be understood and changed alone.

## 2. Finished when

> **What it is about.** Where this version ends. The build stops when every line of "It is finished when" holds.
> **Write here.** What a person can do then, one to five lines, each something to try. Then what we leave out on purpose, a line each.
> **Not here.** The details of one wish go to its step in chapter 5. An idea for later is a step for Later.

### It is finished when

- You open the new Studio at the address you always used, and your data sources, dashboards and presentations from the old Studio are there and open.
- You bring a file in, build a dashboard on it, put one of its charts on a slide and present it, as you do today. It looks and behaves the same.
- You download a dashboard as a file and open it by itself. A file you downloaded from the old Studio still opens too.
- You open the project and see every part in its own folder, named by its tier. The folder of the old Studio is gone, and no file is in another language than TypeScript.
- You open your status report: every check of the old Studio passes in the new one, and the full walk found nothing.
- On your status report the move's temporary helpers stand at zero: no name that begins with "cut", and no thin line that hands a question on.

### Not in this version

- No new ability while the move runs. A wish is written down as a step and waits.
- No screen is redesigned. The Studio looks and behaves as it does today.
- Flowing text, Documents and working together. They are steps for Later.
- The seven faults seen while reading, and what you decided on 27 December 2026 about figures, deleting and copying. They are steps for Later, after the move.
- The old Studio itself is not changed. The move works on a copy.

## 3. How it works

> **What it is about.** The main parts, and the rules that hold for everything we build.
> **Write here.** Each big part with one sentence on what it does (a small project has none). Then what is always true, a line each: on every screen, for all data, for every person.
> **Not here.** A rule for one wish stands on its step in chapter 5. Why we chose something goes to chapter 4. The details of a big project go into `docs/reference/`.

### The main parts

- **The processes (tier 1):** what a person comes to do (Data source, Dashboard, Presentation, and later Documents), each with a layout and a short list of its own things.
- **The shell:** the bar, the home, the addresses and Settings: the frame the processes stand in.
- **The layouts (tier 2):** where things stand and how big they are: a free page, a grid, flowing text.
- **The things (tier 2):** what is put on a page, and what every thing wears: text, table, chart: what every chart shares, chart: its forms, chart: the living blocks, shape, media, controller, typography, appearance.
- **The tools (tier 2):** what acts on a thing, the same on every thing: the workbench and the hands, right panel, filter, steps and motion, presenting, bring in, hand on, undo and versions, find, ideas and help, design theme and templates, parts of the screen, working together.
- **The ground (tier 3):** fourteen parts that nobody sees, with no screen inside: values and their cleaners, keeping and sharing, the switchboard, formulas, reading a file, counting and data rules, how a figure and a date are written, words and the look, one door for every
  action, links between documents, who may see and change, a place in a host product, running by itself, the sheet's own rules.
- **What runs:** the app, what answers at the web address, and the reader of a downloaded file, which put the parts together and hold no rule of the product.
- **The old Studio's folder, `old-studio/`:** the copy the parts are taken out of one at a time, removed when it is empty.

A part's folder is named by its tier: `packages/ground-…`, `packages/layout-…`, `packages/object-…`, `packages/tool-…`, `packages/process-…`, and `apps/…` for what runs.
The details of every part, the pictures and what the reading found: `docs/reference/`, listed in its `README.md`.

### What is always true

- Look down only: a part uses only what is below it, and a process never reaches into another process. A check refuses the rest.
- Decide by what it is: if another process could want it, it is common from its first day.
- Own things on top: a process adds to a common object. It never builds a second one beside it.
- Seen and unseen apart: what a person sees is tier 2. How it is worked out and kept is tier 3.
- An object does not know which process it stands in. It asks the switchboard what is on.
- One door for every action: a click, a key, Undo and the assistant all change a thing the same way.
- What is kept or handed on is values, never code.
- Every screen follows the Madav House theme, in light and in dark, and works on a phone, by touch and by the keys.
- Everything is moved. Nothing is written again, except what is written twice, the page builder and the checks.
- A cut comes before a move: a piece is cut out in the old folder first, and only then moved.
- After every step the Studio works as before, and the old Studio's checks prove it: after a step the quick ones and those of the part it touched, at the end of every stage all of them and the full walk.
- Whoever builds never changes a check to make it pass.
- One part has one worker at a time. No new ability while the move runs.
- A step that fails twice stops and comes to the owner. There is no third try.
- A fault that was already in the old Studio is written down as a step for Later, and is not mended during the move. A fault that the move itself causes is mended at once, in the same step.
- A step takes only what its list names. A row that turns out wrong is asked about, never guessed.
- Rules that draw nothing live with the tool or thing they are about, not in the ground.
- The owner's own files are never opened. No name of another company's product stands in anything we write.

## 4. Decisions

> **What it is about.** What is settled, and why, so that nobody opens it again.
> **Write here.** Each choice between two or more ways, one line with its date. A big one, hard to undo or long discussed, also gets a page: what we looked at, what we chose, and what we turned down.
> **Not here.** Something to build is a step in chapter 5. A choice that is still open goes to chapter 6. What the agent advised is no decision until the owner says yes.

Kept in `docs/decisions.md` and `docs/adr/` (the skill `record-decision`).

## 5. The plan

> **What it is about.** Everything that is built, in its order. A stage is a part of the way that ends with something to try. A step is one thing, built in one go, and its number is its name for good.
> **Write here.** Each wish and requirement as a step: what was asked for, why, how to tell that it is right, and what happens when something goes wrong.
> **Not here.** What holds for every step goes to chapter 3. How it is made in code belongs to the brief of the step.

Kept in `docs/plan/`, a small file for each step (the skill `capture-observation`).

## 6. Open questions

> **What it is about.** What still waits for the owner's decision, and nothing else.
> **Write here.** One question at a time, with the choices, what speaks for and against each, and the one the agent advises.
> **Not here.** What the agent can find out by itself. An answered question leaves this chapter: the answer goes to chapter 1, 2, 3, 4 or 5.

Kept on the step it is about, under "Still open". A question about no single step: `docs/status.md`, "Waiting for the owner".
