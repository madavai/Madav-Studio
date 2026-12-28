# FX18: small faults left by the cleanup (section 17, 23 December 2026)

The brief: `docs/briefs/FX18.md`. Begun on `main` (a26555a). Decisions 5788 to 5790 (`docs/adr/5788-a-list-of-bars-gives-way-and-a-chart-comes-in-alone.md`); 5791 to 5794 not used.

## What was built
| Point | Before | Now | Where |
|---|---|---|---|
| 1. A notice's line under the icons | 0 pixels on five forms: a pie, a map, a gauge, a figure with its trend, a radar | 8 there; the head's own gap elsewhere (12, a funnel's 8), never both | `.nt-say`, one rule in both stylesheets |
| 2. A tile's notes in French and Spanish | a plan, a what-if, a board to decide at, "Only the budget's …", why a chart is not set against the budget, what of a budget is counted together, "Showing every row." and "… record." stood in English | in the reader's language; the reason also where the panel says it on hover | `templates/shell/languages.js` |
| 3. A list of bars in two columns at 1024 | no names, the per cent and the pager 31 pixels out | names over their bars, all inside; the per cent gives way | `.panel .list`, a container |
| 3. A controller in a downloaded file | 63 pixels out at 1024, 25 at 390 (downloaded at 1440) | inside its tile, in its middle | `.v-still .cv-xtile>.cv-ctl` |
| 4. A slide with charts of several dashboards | the whole slide drawn again as rows arrive (the walk's slide of two: four drawings) | drawn once, each chart alone as its rows are in | `chartCame` (`views/lib/slide.js`), `_cvAgain` (`canvas/renderer.js`) |
| 4. A slide's own page filter after a fresh load (found here, the coordinator's yes) | every month shown, the bar said "Month All", presented too; its editing screen opened in that moment lost the kept filters | the kept month stands as the rows come in; nothing is lost; a choice the reader makes meanwhile wins | `slideFilt` (`views/lib/kpihost.js`) |
| 5. "A fresh store's first burst" | 6 of 20 calls answered 500 | all answered, every action kept | `seedOnce` (`functions/api/store.js`) |
| 6. Dead names | `.wg-bell` moved by `dress`, the styles `.wg-imi` (a row of Needs attention), a comment naming BL2, nine shadows no stylesheet asks for (eight of CL7's, one of TE2d's) | gone | `heads.js`, `portal.css`, `slide.js`, `themes/house.json` |

**Point 5, which was behind**: the store. Every call of a fresh store's first moment carries the kept lists in and writes the same mark; the host takes one write a second to
a key, so the second one threw. The carry changes nothing when it is done twice, so a mark refused is no fault of the call. For the host: the function goes out with the next publishing.

**Point 6, how it was looked for**: every name in the stylesheets, scripts and texts of the page before CL6 against today's: what is styled or asked and no longer made. Found besides, older than CL6 and left:
the keyframes `wg-hdin` (`portal.css`), which nothing plays.

**The whole slide is still drawn** where something else on it reads the page whose rows arrive (a block, a figure in words, a fill, a controller, a condition), where it keeps page filters or the remarkable's
steps, where a table filters the page, where the chart follows a driver or is seen through a window.

**A dashboard's own kept filters** (FX14) have no such fault: a dashboard is made once its rows are in, and a chart of it on another dashboard takes them with the rows (both looked at after a fresh load).

## Left out, on purpose
- "A resource in two groups counts in both." and "Amount divided by hours; …": only the old built-in pages say them; they leave with CL8.
- The two notes only a downloaded file says (a board as it starts, a drag that works in the app): a dashboard's file speaks English.

## Limits
- The editing screen draws its stage whole as rows arrive, as before (`liveChart`, `templates/editor/drawing.js`): not named by the brief.
- Five forms' tiles stand as blocks because the tile carries the class of its drawing; the notice's rule names the five. Giving the drawings a class of their own would give those tiles the gap every
  other tile has, but moves every gauge and map by 12 pixels: not this step's.
- On a phone (390) the last column's figure of three charts of How to stands 3 to 5 pixels past its tile, as on `main`.
- In a downloaded file switched to dark a controller's figure stays dark on dark: its colours are written as the app drew it. As on `main`; seen here, not mended.

## The checks
| Check | On which head | Result |
|---|---|---|
| The whole unit suite and every `tools/check-*.mjs`, three copies side by side | 5c3af0b, before FX17 joined | 723 tests (1 skipped), 105 component checks, none failed; a fresh build equals `site/` |
| `tests.test_rules`, `test_core_engine` (47), `test_split` (12), `test_site` (4), `test_theme`, `test_canvas`, `test_notice`, `test_adr`, `test_walk`; `tokens.py --check` | the join of FX17 | pass |
| The step's block "FX18" | the join, both pages | 13 checks each; on `main`'s own page eleven of the 13 fail, each point's own among them |
| FX17 8, "440" 8, "Steps on a dashboard" (U6) 14, DT1 (a dashboard's head) 8, DT1 (a theme's rail) 71, CL6 10 | the join, the test page | pass; FX17 8 on the app's page too |
| OL-3c 15, AF-G2 5, OF1 2, Charts on slides 12 | af186d6 (the step whole, before one style rule moved) | pass |
| A chart on a slide 7, SP2 12, FR-N 5, FX12 16, A dashboard downloaded as HTML 11, SC-I 5, SP5 5 | 5c3af0b | pass |
| CL7 11, FX13 17, FX14 20, FX15 10, SP1 12, Y2 8, Y-B 6, FR-I 10, FR-J 11, FR-B 6, DP1 7, DF1 19, CT1 17, OT1 10, combined charts 21, One tile and its controls 14 | 90e3137's build, before the mend of the page filters | pass |
| The load tool, scenario 2, `--dry --quick --objects`, three times | the step | every mark passes |
| The page before the first screen (`beforeAppKB`, ceiling 6,430) | the join | 6,258.2 KB on `main`, 6,263.1 KB here |
| The walk's headers | the join | 474: `main`'s 472, FX17's one, this step's one |

Looked at: Finance and How to in French light and Spanish dark, a slide with charts of two dashboards light and dark, a downloaded How to light and dark, each at 1440, 1024 and 390.
