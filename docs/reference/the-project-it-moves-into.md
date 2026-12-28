# The project it moves into

How the blueprint sits in the structure of Madav-Studio.

## What the template gives, and what the blueprint puts there

| Place in the project | What the template says it is | What of the blueprint stands there |
|---|---|---|
| **packages/*** | One job a part. Others use it only by its name, through its front door (src/index.ts). | Every part of the ground, every layout, thing and tool, and every process. One part each. |
| **apps/*** | What a person or a machine runs. It puts packages together and holds no rule of the product. | The Studio page with the shell; what runs at the host; the reader of a downloaded file. |
| **A part's own CLAUDE.md** | The rules for that part alone, at most 60 lines, read when the part is worked on. | The part's promises from the blueprint, and which parts it may use. |
| **docs/reference/** | The details, one page a subject, written when the subject is about to be built. | One page per section of this blueprint, with its list to cover. |
| **docs/plan/** | One small file a step, made by the project's own tool, with "Good looks like". | The 243 steps of the move, each made with the project's tool. |
| **docs/decisions.md, docs/adr/** | One line a decision; a big one has a page with its reasons. | The three tiers, the six rules, everything in TypeScript, everything is moved. |
| **docs/blueprint.md** | Six chapters. Chapters 1 to 3 are written there; the decisions, the plan and the open questions are kept in their own places. | Chapters 1 to 3 of this blueprint. Chapter 3 is one page, and its details are these reference pages. |
| **docs/materials/** | What the owner gives: screenshots, examples, files. | What the readers found in the old Studio, part by part, and what is kept of the first reading. |
| **design/house-theme/** | A copy of the Madav House theme, never edited here; every colour, font and size comes from its values. | What "Words and the look" reads. |
| **tools/** | The shape check, the gate, the plan, the locks. They run by themselves. | The guard of the tiers is added to the gate as a check of the project. |

## The parts, by tier

Chosen by the owner on 26 December 2026: the template's two folders are kept, and the first word of a part's name is its tier, so the folder reads in the order of the blueprint and a check can tell which way a part looks.

| Tier | Parts in packages/ | May use |
|---|---|---|
| **The ground** | ground-values, ground-keeping, ground-switchboard, ground-formulas, ground-reading, ground-counting, ground-figures, ground-words, ground-door, ground-links, ground-access, ground-host, ground-jobs, ground-sheet | other parts of the ground only |
| **Layouts** | layout-free-page, layout-grid, layout-flow | the ground |
| **Things and what they wear** | object-text, object-table, object-chart, object-chart-forms, object-chart-blocks, object-shape, object-media, object-controller, object-typography, object-appearance | the ground; Typography and Appearance |
| **Tools** | tool-workbench, tool-panel, tool-filter, tool-steps, tool-presenting, tool-bring-in, tool-hand-on, tool-undo, tool-find, tool-themes, tool-screen, tool-together | the ground, layouts and things |
| **Processes** | process-data-source, process-dashboard, process-presentation, process-documents | everything below; never another process |
| **What runs** (apps/) | studio (the page and the shell), host (the store and the assistant at the web address), viewer (a downloaded file); during the move, bridge (the old shared name) | packages by their names |

About 46 parts. The chart is three parts because the template allows a part at most 100 code files, and the chart family is larger than that.

## What the template already holds, and what must be added

### Already held by the template

- A part is used only through its front door: the shape check refuses a path that reaches past it.
- A part stays small: at most 100 code files, its own rules at most 60 lines.
- TypeScript, strict, checked on every pull request.
- Nothing new at the top of the repository without the owner's yes.
- No colour written by hand in a screen.
- One small file a step; no step built before it says what good looks like.
- One worker a step, a reviewer who did not build it, a handover by itself.

### Already added by this project

- **The guard of the tiers:** `node tools/check-tiers.mjs`, which the gate runs too. The template knows front doors, not tiers.
  It reads what each part uses, in its code and its `package.json`, and fails when a part uses what the table above does not allow.
  A part is judged from the moment its folder is there with a tier's word in its name. Without one it is not judged, and the guard names it.
- **The page for a browser:** `npm run build` (`tools/build-page.mjs`). It turns what runs in `apps/`, with the parts it uses by their names, into a page.
  An app has a page when it holds `src/page.html`: that file and `src/page.ts` become `dist/<app>/index.html` and `page.js`. Its own style sheet, where it has one, is `src/page.css`. `dist/` is not committed.
  The tool is esbuild, MIT licence, held at exactly 0.28.2 in `package.json`. It does not check types: that stays `npm run types`.
- **The look of a page:** a page that loads `theme.css` gets the House theme beside it when it is built (`tools/theme-sheet.mjs`).
  `theme.css` is made from `design/house-theme/tokens.json`: a value named `canvas` there is `var(--canvas)` on the page, and a font family `title` is `var(--font-title)`. The fonts and their licences go along.
  Dark is the first face. The page puts `data-theme="light"` on its root for light, and `data-phone` for a phone, as the theme says.
  The theme's ready-made objects (its bundle) are not taken in: the template takes the values, the fonts, the logos and the theme's own page.
- **The House theme, less four pictures:** the marks of other makers under `brand/` in the theme's home have no licence beside them, and are left out.
  To take a newer theme in: `node tools/theme.mjs --from <a copy of the checkout whose project/brand/ is empty>`.
- **The same build on every computer:** `node tools/build-page.mjs --check`, which the gate runs too.
  The page is built in two folders and compared byte for byte, and then with the marks (SHA-256) in `tools/page-marks.txt`, so that every computer is held to the same page.
  Who changes the page on purpose writes the marks anew, with `node tools/build-page.mjs --write-marks`, and commits them. After a merge that meets another change of the page: the same command.

- **The bridge to the old shared name:** `apps/bridge`, with its build side `tools/bridge.mjs`. It stays until the last part has moved.
  A moved part offers its functions through its front door; the bridge hangs them on the old Studio's shared name, under the names they had, so the scripts that have not moved find them as before.
  `node tools/bridge.mjs` makes the scripts that stand where the moved ones stood; `--write` also writes anew the list of what existed;
  `--check`, which the gate runs too, fails when the list is behind the old scripts or something is carried that may not be.
  The list for a person: `docs/reference/what-goes-through-the-bridge.md`. How a step uses it: `docs/reference/how-the-move-goes.md`, "How a part is put on the bridge".

### To be added by this project

- **A browser for the walk**, held at one exact version. Today the page is opened in the browser of the machine a session runs on; on GitHub's machine that one check is left out, and says so.
- **The old Studio's own checks**, run after every part moved.

## Observations and advice

### The fit is good

The template's "part with a front door" is the blueprint's "one object, asked by its name". Nothing in the blueprint has to bend to fit it.

### Tiers by name, not by folder

Chosen by the owner. The template's two folders stay and the tier is in the part's name, so every update of the template's rules keeps working.

### The first thing to show is the same Studio

The template asks what a person can do when a version is finished. For the move the answer is plain: everything the old Studio can do, from the new structure.

### A part's page is written as it moves

The rules of an area exist in the old Studio. They move with their part and become that part's own page.

### Workers by parts

Two parts that do not meet can move at once. Two workers are never in one part. How many run at once is the owner's.

### The look comes from its own home

The House theme is taken in from its own repository, `madavai/madav-house-theme`, with the skill `update-theme`. The session that does it needs access to that repository.

## What was not checked

**What was not checked:** the set-up of the project was not run. The steps were made with the template's own tool, and its shape check passes with these pages in place. The names of the parts are a proposal.
