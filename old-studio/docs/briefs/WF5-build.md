# WF5 build document · The owner's two choices from WF4, and Y3 with reduced motion (before S19)

Worker for WF5 of section 17, on `claude/s17-WF5` (made from `origin/main` at `d5fbc6c1`). The brief: `docs/briefs/WF5.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUNPsiKFvPAykJM5BUT` (section 17, part 8). Decisions 4870 to 4889.

## The owner's words (19 December 2026, two selectable prompts)
- **4865, the insert bar tight at 1440**: chosen **"Fold extra chips into More"**: at 1440 and narrower the slide editor's insert bar
  folds its last chips into More, as on a phone (PHN7's `fitBar` rule in `templates/editor/screen.js`: one rule for every width, never
  a second one); nothing removed; the walk checks failing on purpose (Recipes, Living blocks, More living blocks, OL0's and RL1's rail)
  brought to it and passing.
- **4866, French words cut in a living block's design options**: chosen **"Icons for the choices"**: the four-way choices of a living
  block's design (LO1, LO2: "Normal", "Courbes", "Aucune", "Longue" and their kin) become icons (`PORTAL.icons`, the house's one icon
  set; new icons drawn there if missing) with the word on hover and as the accessible name, in every language; the panel's rule (name
  left, controls right).
- **4864, Y3 "with reduced motion it stands at the middle at once"** (WF4 left it open): find why nothing is lit 40 ms after the double
  click under reduced motion, fix the app or the check.

## Where things are
- The bar's fitting rule: `fitBar` in `templates/editor/screen.js` (stages `snug`, `tight`, folding into More); its styles
  `templates/shell.css` (`.ed-bar.snug`, `.ed-bar.tight`).
- A living block's design cards: `blkDesign` in `templates/editor/blocks.js` (LO1); its options `PORTAL.blocks.OPT` (`templates/blocks.js`).
- Y3: `templates/spotbox.js`, `templates/spotlight.js`; the walk block "Spotlight while presenting" in `tools/check-served.js`.
- The walk's blocks run alone: `NODE_PATH=/opt/node-tools/node_modules node tools/check-block.js "<first comment>" "<next comment>"`.
- Fence: BX4 (observation 359) in `templates/editor/screen.js`, `shell.css`, `shell/head.js`: merge `origin/main` often.

## Order of work
1. 4865: the bar folds instead of narrowing; the six checks brought to it; their blocks run.
2. 4866: the four-way choices of a block's design as icons; the Living blocks block (French card) and LO1/LO2 run.
3. 4864: Y3 under reduced motion, its cause, the fix; the Spotlight block run.
4. Rules into `.claude/rules/editor.md` and `docs/reference/editor.md`; Help where something new shows.
5. Merge `origin/main`, the light checks, report.

## Progress
- [x] 1. 4865
- [x] 2. 4866 (Speed's French line open: 4874)
- [x] 3. 4864 (4870)
- [x] 4. Rules and Help
- [x] 5. Main merged (no change on main since the branch), light checks, report

## Decisions
- **4870** (app, Y3's cause) One double click on a chart read opened two things: FR-O's Dive in (`PORTAL.dive.watch`, on the click whose
  `detail` is 2) and Y3's spotlight (on `dblclick`). With reduced motion the dive's stage stood at once and the double click landed on
  it, so nothing was spotlit (WF4's 4864); without it the two raced (both open, or one). The double click is the spotlight's wherever
  Admin Control's row `spot` is on for the surface the thing stands on (`PORTAL.spotbox.takes(where)`, asked by the spotlight's
  listener and by `dive.watch`); where that row is off a chart's double click dives in, as FR-O built it. Nothing removed: Dive in
  stays on the title row and the show's bar. FR-O's checks and the Help's dive entry say so. **A choice for the owner to confirm**
  (the owner chose "Double click" for Y3, observation 158; the dive's double click was a worker's choice).
- **4871** (app, 4865) `fitBar`: closer first (`snug`), then the last chips fold into More (Ask Madav first, Text never) while the bar
  stays close; every chip keeps its 64 at every width. The stage "tight" (chips as wide as their words, 44 at the least) is deleted
  with its style (`.ed-bar.tight`): it can no longer be reached. At 1440 with the panel open a slide's bar holds Text to Logo and folds
  the Hand and Ask Madav (en, fr, es); with Shapes off both come back.
- **4872** (checks, 4865) Recipes, Living blocks, More living blocks: the bar's chips at 64, the folded ones the bar's last (`fold`,
  `tail`), More shown when one is folded, twelve chips in all; OL0 (RL1): the rail narrows by a chip, or a folded chip comes back; the
  narrow windows' block: every chip shown 64 or wider. The walk's helper `TOOL(pg, id)` presses a tool where it stands (on the bar, or
  through More's menu or sheet); every press of a chip goes through it.
- **4873** (app, 4866) The short choices of a living block's cards are icon tiles of `PORTAL.icons` (`bkSeg`, `bkIc`): Words, Figures as,
  Corners, Thickness (one line at three weights), Gaps, Ground, Its parts, At its end, Shows, Drawn as, Sides; each named on hover by its
  word and hint (the panel's new row option `named`: "Courbes · Arrondis") and to a screen reader by its word. Figures as was a list of
  three whose French value was cut; it is a short choice, so it joined them.
- **4874** Open, for the owner: Speed (LD1) stays a list, its row saying the preset, the whole time and the time a month takes (the
  owner's LD1 rule); in French "Normal · 8 s · 0.8 s par mois" is 28 px wider than its field and is cut (the Living blocks block's
  French card check). Options: (a) Speed's row as wide as the card (PN1 allows a list to be `wide`), (b) the row says the preset and the
  whole time, the time a month in its menu and on hover, (c) Speed as three icons with the times on hover.
- **4875** (checks) The phrase box's Shows row: its choices named by their accessible name and drawn as icons; RL1's and U2's slide
  bar read folded chips as 4872 does; the Living blocks French card reads the row Living block ("Bloc vivant", BX2 batch 5, #390).

## Blocks run (main company, `tools/check-block.js`)
Passed: Spotlight while presenting (Y3, all checks, reduced motion included), FR-O, Recipes, OL0, RL1, U2, The editing screen's frame
(narrow windows), More living blocks, The phrase box, LO1's design options, LO2's abilities. Living blocks: every check but the French
card's, which fails only on Speed's French line (4874, open for the owner). Unit tests 611 OK (3 skipped); `tools/tokens.py --check`
clean; `check-spotlight`, `check-dive`, `check-core`, `check-help`, `check-register`, `check-inserts`, `check-cards` pass; a fresh
build equals `site/`.
