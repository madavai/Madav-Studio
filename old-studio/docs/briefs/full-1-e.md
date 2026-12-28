# FULL1, part E: the walk through the whole app, second half

The walkthrough session's report on `docs/briefs/FULL1.md`, part E, 27 December 2026. Nothing was mended and no check was changed.

## The head
`main` at `f39ba8b4`, its code 010c35e0. A fresh build equals the committed `site/`; `tools/tokens.py --check` is clean.

## The counts
| | Blocks | Checks |
|---|---|---|
| Run | 309 | 4,246 |
| Green | 303 | 4,235 |
| Red | 6 | 11 |

Of the six red blocks: load 0, **known 5, older 1, today 0**, not finished 0. None stopped by an error, none ran out of time, no error of the page on any page of any block. **Five are the check's (10 red checks), one is the app's (1 red check).** No lost work and no wrong figure was found.

**How it was run.** Every block of `tools/check-served.js` whose header line stands at line 23744 or after it, each in a process of its own with its own temporary folder, cut as `tools/check-block.js` cuts them but by their line, four at a time (until 21:36 UTC, some 74 minutes). Left out: the walk's own end (line 45432 on), two checks that read the lists of the whole walk; what they ask was asked of each block. The six red ones then ran alone, one after another, and once on d4bbdfdc, built in a worktree of its own: the same lines with the same values each time.

## The red ones
| Block (line): checks red | Known, older or today | The check or the app | What a person sees, with its steps | How bad, how often | The file a mend would touch |
|---|---|---|---|---|---|
| **BU1: a step the example's notes name is the app's** (43807): 1 | **Older**: red on d4bbdfdc with the same line. Section 7 has it as "right alone, red now and then when the machine is busy"; here it was red every time, alone too | **The app** (the example's own words) | The dashboard How to, any chart: its note says for example "How: Create a chart > Big figure; then What it counts: Calculation". Edit, press the tile, or Chart > Create a chart > Big figure: **there is no card of that name**, in the panel or in the window. Calculation stands in the card named after the measure ("Revenue (EUR)"). The same for "Numbers and dates" (now "Numbers and months"), "Filters of its own", "Grouped by", and Height, which left the card Look. 346 names in 117 of the 128 notes; the check prints the first 8 alone | Looks wrong: every such note sends the reader to something that is not there. Whoever learns from How to meets it at once; nobody else | The notes: `sample/brenvo/build/howto-all.js`, `howto-more.js`, `how-to-dashboard.js`, then `sample/brenvo/example.json.gz` and `site/example/` |
| One right-pane builder, OL1 (24715): 1 | Known (8118781104) | The check | Nothing wrong. It asks for one card "A figure"; that is now four, Goal, How it shows, Compare with and Size, and Title and legend stands last | None | `tools/check-served.js` |
| CS1: the tour deleted (25528): 1 | Known | The check | Nothing wrong. The sentence now says "on a slide" too, and the page has the part "Keys, while a slide is edited" | None | `tools/check-served.js` |
| FX21: a dashboard's title row (34355): 6 | Known | The check | Nothing wrong. All six want the row without the tool "Copy a link to this view" (point B35) | None | `tools/check-served.js` |
| No reload after a save, DA3p2c (34621): 1 | Known | The check | Nothing wrong. It wants the sort gone after a reload; it stays now | None | `tools/check-served.js` |
| NE1: a data source started empty (37432): 1 | Known (8121037626) | The check | Nothing wrong. In all nine tables the record differs in one entry alone, `alias` (the name a heading had before it was typed anew); rows, figures, kinds and what is left out are the same | None | `tools/check-served.js` |

## What proves it
- **Pressed on the built `site/`** with a real mouse and real keys, on a file of four rows (Units 5, 40, 12, 3), the answers worked out before:
  - Units says 60, January 45, February 15, down 67%.
  - Sorted from the largest: 40, 12, 5, 3; the same after a reload.
  - A goal of 120 typed in the card Goal: "60 under 120", and the card Colour comes.
  - Copy a link: said as copied, on the clipboard, and it opens the page; at 641 the row takes a second line and nothing is cut.
  - The keys' page read. How to: the notes read, two tiles pressed (a figure and columns), and the window Create a chart for a figure, columns and a pie: none has a card of the old names.
- **The five checks have no second cause**: in a scratch copy of the walk with only the outdated expectation changed, all five blocks are green to their end (13, 4, 13, 10 and 16 checks). Nothing of it is in this branch.

## Beside the way (no check is red for it)
- **Six notes of How to are cut off in the middle of a word**, since a note holds 400 characters: the first one ends "a chart's data source is chosen before its for". Seen on the page; the other five counted in the file. Looks wrong; the same readers.
- **The check BU1 sees too little**: a name that no chart has at all is passed over. "Labels, legend and scale" stands in 46 notes and "Targets and colours" in 36, and neither was among the cards read on the charts pressed. Whoever mends the notes should look for these too.

## What was not checked
- **The published copy and the web address**: the walk ran on the built page alone. Copy a link was not pressed on the Studio link, where it is greyed.
- **NE1's nine tables were not pasted by hand**: its verdict rests on the records compared entry by entry.
- **By hand not looked at**: dark, French and Spanish, a phone. The blocks do it themselves and are green there, but for FX21's lines, green in the scratch copy.
- **The Help** also says "Grouped by", "Filters of its own" and "What it counts" of a slide's living block; whether those cards still stand there was not pressed.
