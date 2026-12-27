# FX21, the record: a dashboard's title row holds the page's tools; Read it to me, the records and two ways of the lens leave

Built from `docs/briefs/FX21.md` (observation 488; relayed as 487) on `claude/s17-FX21`. Decisions 5805 to 5809:
`docs/adr/5805-a-dashboards-title-row-holds-its-tools.md`.

## 1. The list: what hung on each thing, and where it went
| What | Where it stood | Where it went |
|---|---|---|
| **Read it to me**, a dashboard's button and card | `widgets/heads.js` (`#wg-read`), `widgets/kpi.js` (`readOpen`, `_cvRead`, `lent().read`) | out |
| the show's | `present/show.js` (`#pz-read`, `slReadB`, `slReadFor`, `slReadNow`, `slReadOpen`, `slReadShut`), `views/lib/slide.js` (`_cvRead`) | out |
| a downloaded dashboard's | `viewer.js` (`readOpen`, `fSaid`, the small card `pop`/`popShut` nothing else opened, `v-st-read` on the stage), `filelook.js` (the bar's entry, `ICON.read`), the frames handed by `widgets/options.js` and `explore.js` | out |
| the paragraph itself | `ideas.js` (`page`, `LIM.read`), the frames `page`, `page1`, `pageS`, `pageS1`, `pageF`, `pageMore` in three languages (`register.json`, `register.js` `FRAME_KEYS`) | out: nothing else asked them |
| the idea engine in a file | `engine/build/slice.py` (`shell-ideas`) | out: Read it to me was all a file asked of it |
| its capabilities | `register.json` `dash:readme`, `deck:readme`, the row `words` | out; the row `words` stays (In words) |
| words, styles | `shell/languages.js` (five), `styles/portal.css` (`.wg-readp`, `.wg-readf`, a file's own card `.wg-bpop:not(.mn)`), `shell.css` (`.pz-read`, `.pz-readp`, `.pz-readf`) | out |
| Help | `slide-read`, `dash-read`; `dash-file-plays` (its third step), two rings of Try it that pointed at the button | out; reworded; the rings point at Play |
| the example's How to | the text tile "Read it to me" (both saved views) | out, by `GONE` of `tools/make-example.py` |
| checks | `check-register`, `check-filelook`, `check-help`, `tests/test_slice.py`; walk blocks (part 4) | brought to the step |
| **Shared, staying** | `tileSay` (Play's caption), `says` in a file (the same caption and the eye list's names), `PORTAL.ideas.tileSentence` and In words | unchanged |
| **"N records"** | `widgets/heads.js` (`#wg-lines`, `IC.lines`), `viewer.js` (`counted`, `#v-lines`), `filelook.js` (`lines`, `digits`), `.wg-lntile`, two word patterns, Help `dash-lines` | out; `dash-lines` leads to a chart's three dots and to Download |
| staying | `openLines`, a tile's "The records behind it", Download's spreadsheet of the lines, a file's window of the lines (from a tile's three dots) | unchanged |
| **"Also figures from"** (the chip of three or more, the line of one or two) | `shell/documents.js` (`srcHere`), `shell/themes.js` (`from`), `languages.js` | About this data: the part `#wg-ab-from` (`widgets/reading.js` `aboutFrom`, `fromPart`), the names by `srcFrom` as values; `srcHere` keeps the way to the page's own source |
| **The lens's two ways** | `glass.js` (`KINDS`, `NAME`, `NONE`, `OTHER`, `REST`, `ROWS`, `other`, the asked `as`), five words, the synonyms and sentences of `dash:glass` and `deck:glass`, Help `dash-lens`, the example's tile, `check-glass` | out |
| **The ⋯ of a title row** (observation 440) | `kpihost.js` `fold`, `[data-fold]`, `bar.js` `barOwn`, `OWN`, `barplan.js` `more`, `headdraw.js` `el`, the word "More options" | out: a full row goes on a second line (479), nothing folds |

What a person still has: a kept dashboard, slide or presentation holds nothing of the four (the card, the count, the lens and the fold kept
nothing); a file downloaded before keeps its own code and opens as it did.

## 2. What was built
- **The title row** (point 5): `PORTAL.kpiHost.head` puts the place first in `.xp-top` and hands it to `PORTAL.shell.barDown`; `PORTAL.barplan.plan` says `down` for a dashboard as for the
  home and a slide. The groups of the row draw no box, so one gap and one size hold whatever tool is off; a full row goes on a second line.
- **A page drawn unseen** handed its place over last and took the tools from the page that showed: `dnPlace` takes the place of the page that shows.
- **About this data** (point 3) stands also on a dashboard with no figures of its own, for that part alone; a source that is gone is said as before, with no link.
- **The editing screen** has none of the seven in the page (one line of `shell.css`), as before, when they stood on the bar it hides.

## 3. The walk
The block "FX21", on the test page and on the app's own (14 of 14 on both). Against main's build (the walk's file copied beside it) every point it reaches fails, and
at point 3 it stops with an error, the part not being there. The blocks brought to the step, each because it read what left or where the tools stood: RN1, AF-F, the looks' row, the
standard tile in another form, the bar the same on every page, a downloaded dashboard, CS1's tools, the window Your data sources, FX12, 440, 449, the
sources' chip, FR-O and those that opened the lines by `#wg-lines`; none loosened: each asks the same thing of the place where it stands now (a phone's file has six
icons for seven).

36 neighbours were walked, each alone, on the test page before the last two merges of main. Six failed, each a check that read the old place, and pass since: the standard tile, the bar on every page, a downloaded dashboard, CS1's tools, the
window Your data sources and EN6 (the walk's helper that opens the lines did not know a phone's sheet). The whole suite (725 tests, 105 component checks) ran once at 2135a1e: two tests read what left
(`test_away`, `test_pagetools`), brought to the step. Before the first screen: 6,252 KB on main at TE3b, 6,237 KB with the step then; 6,242 KB with FX19 and NE1 in.

## 4. Limits
- The Help's sentences on slides still say "on the top bar" since step CS1; those of a dashboard are brought to the title's row. Not named by the brief.
- The rows of About this data that say what to look at ("51,050 of 93,781 records with no ...") have no French or Spanish on main either.
- `sample/brenvo/build/*.js`, the record of how the example was made, still names the tile that left; `tools/make-example.py` takes it out.
- A row of tools nearly as wide as the window goes on its second line at the right end.
