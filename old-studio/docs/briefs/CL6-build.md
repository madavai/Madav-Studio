# CL6: Review, Tell it as a story and Follow one thing out of the code; a full row on a second line (section 17, 23 December 2026)

The brief: `docs/briefs/CL6.md`. Observations 477, 478, 479. Decisions 5713 to 5719 (`docs/adr/5713-...md`). Built on FX15's head.

## 1. What hung on each, and where it went

| What | Review | Tell it as a story | Follow one thing |
|---|---|---|---|
| Its files | `templates/review.js` deleted | `templates/storytell.js`, `templates/shell/tell.js` deleted | `templates/follow.js`, `templates/present/follow.js` deleted |
| Script tags and parts | `shell-review` | `shell-storytell`, the include in the file's slice; `shell/parts.txt` | `shell-follow`; `present/parts.txt` |
| A downloaded file (`engine/build/slice.py`) | its line of the refused parts | its line of the playing slice; the bar's icon, the menu and the slides of a story in `viewer.js`; `filelook.js`'s icon and entry; `views.js`'s branch | was never in a file |
| The core engine's table | row `review` | row `story` | row `follow`, `dash:follow`, `deck:follow`, the five frames `fw...` in three languages (`register.js`) |
| Buttons | the bar's `#portal-review`, its place in `barplan.js` | `#wg-story` (`heads.js`), the start window's card (`templates.js`) | `#wg-follow` (`heads.js`), the show's `#pz-follow` (`show.js`, `time.js`) |
| What a page lent | none | `_cvStory`, `storyRead` (`kpi.js`) | `_cvFollow`, `followLend`, the band (`kpi.js`, `reading.js`), a slide's own (`slide.js`) |
| Words (three languages) | its line and two patterns; "Review" itself stays (a living block's sample says it) | its lines | its line |
| Styles | `.rv-*` | none of its own | `.fw-*` in both stylesheets, `.wg-fwh` |
| Help | `review-mode` | `dash-story`, `story-templates`, `story-month`; `dash-file-plays` names two tools, not three | `dash-follow` |
| The store | the kind `comments` (`objects/rules.js`), its line of `mine.js` | none | none |
| Checks | `check-review.mjs`, `test_review.py` | `check-storytell.mjs`, `test_storytell.py` | `check-follow.mjs`, `test_follow.py` |
| Walk | half of "Chapters and review mode" | "Tell it as a story"; a part of DF1 | a part of FR-N |
| The assistant's descriptions, a theme's section, the budgets | none | none | none |

**Shared, and stays**: how a tile lands on a slide (`landOf`) and says itself in words (`tileSay`); the show asked the bar to be painted again
through `reviewPaint`, which is `barPaint` now. `PORTAL.dashfit`'s option `whole` served the file's story alone and is gone with it. A story that
forks, a scrolling story and "the story finds itself" never asked `storytell.js`: untouched. Actions and decisions: untouched.

**What was made**: a presentation told from a dashboard is an ordinary presentation and opens (checked with one made on the head before this step);
comments (`portal.review`) and switches of the three stay in the browser unread; a file downloaded before keeps its story, it carries its own code.

## 2. The second line (observation 479)
- `templates/rowfit.js`: two rows of the table are marked `two`. The filters wrap (in the stylesheet); a full head takes the class `rf-two` and its
  icons stand under its title, at the right. From 641 up; at 640 and narrower everything is as it was.
- A downloaded file has no helper: the same by the stylesheet (`wg-file` on its grid).
- A title's room is measured by its words: four figures side by side stood on one line but for one.
- "+ Sticker", which shows under the pointer, stands at the end of the title's line in such a head, not on a line of its own.

| Icons cut off in a narrow tile | Before | Now |
|---|---|---|
| 1024 wide, a tile of two columns | 3 to 4 of 5 to 6 | none |
| 1024 wide, a tile of three columns | 2 of 6 (the three dots) | none |
| The show at 1440, a quarter's tile | 1 of 5 | none |
| Seventeen filters past the line at 1440 / 1024 | 703 / 1,119 pixels | 0 / 0 (two / three lines) |
| A title's width in a file's narrow tile | 31 to 46 pixels | the whole line |

## 3. What a tile draws fits the tile (asked by the coordinator after the first look)
| The page wider than the window by | Before | Now |
|---|---|---|
| How to, first tab (scorecards) at 1440 / 1024 | 129 / 267 pixels | 0 / 0 |
| How to, Pies and rings at 1024 | 36 | 0 |
| A month chart in a file's quarter tile at 1024 | out of its tile | inside it |

A scorecard and a pie's list looked at the window's width, not at their tile's (`.wg-scs`, `.wg-rbox` are containers now); a file's chart bodies grew with
their contents (five grids of `viewer.js`).

## 4. Found on the way, not mended (the same before this step)
1. A list of bars in a tile of two columns runs out of it at 1024 (its shares and its pager); the page is not wider for it.
2. A controller in a tile of a third stands up to 63 pixels out of it in a downloaded file at 1024 and 390 (How to, Controls, blocks, steps).
