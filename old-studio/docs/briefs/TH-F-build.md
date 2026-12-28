# TH-F, the build record: a downloaded file without the logos, its foot one line and the theme's own (observation 473)

Branch `claude/s17-TH-F`, 22 December 2026, decisions 5550 to 5557 (`docs/adr/5550-the-foot-is-the-themes.md`; 5558 to 5564 not used).
Coordinator: section 17, part 10. It replaces the owner's wish of 18 December 2026 (step BR1).

## 1. What a person sees
- **Every downloaded file**: no logo in its bar, no logo and no words about the app at its foot, no word before the date. The bar keeps its
  tools, light and dark and Download a copy.
- **The foot is one line**: "22 December 2026" at the left (the date in the language in use), "Copyright 2026 Madav PLLC" at the right, the
  year the file's own. Where the theme gives them, a line above it: a text at the left, the website and the links side by side at the
  right, wrapping only where the room is too narrow.
- **Settings > Design themes > a theme > Downloaded file**: in the right panel, after "On top and at the foot", the card **The foot**: About,
  Website, Rights (filled in with Madav PLLC), and a round plus "Add a link"; each link a card (Name, Address, Shape, Remove this link), six
  at most. What is typed shows in the sample at once and is a step of Undo. The card is away while Foot is None.
- **The sample** has no bar for scrolling sideways; on a phone its table shows the region, the total and the change, without the months.
- **Settings > Web address** (it was Web and foot): the row and the window hold the app's web address alone.
- **What a file wears**: the foot of the theme its dashboard or slides wear, the default theme's where they wear none. A PDF report has one
  foot, on its last sheet: of the theme that sheet's page wears. Every block in one file: the default theme's.

## 2. A file downloaded before and after
| | Before | After |
|---|---|---|
| The bar | the app's logo, then the tools | the tools alone |
| Slides as a web page | the app's logo in the bar | no logo; the file does not carry it either |
| The foot | the logo, "Created by Madav Studio", a line about the app, "File made 22 December 2026", "© 2026 Madav Studio · Made with Madav Studio; all rights reserved" | "22 December 2026" and "Copyright 2026 Madav PLLC" |
| The website and links | the website over the links | side by side in one row |
| Whose words | Settings', the same in every file | the theme's the file wears |

A file downloaded before this step keeps what it shows.

## 3. What was deleted, and what depended on it
| Deleted | What depended on it, and what stands now |
|---|---|
| The logo in a file's bar (`fileBar`; `MARK` in `shell/bar.js` for slides as a web page; the logo's data in that file, `portalHtml`) | nothing else: the app's own bar keeps its logo |
| The foot's logo: `foot.mark` in the settings, its reading in `engine/company.py` (`foot_page`), its check in `filelook.js`, the picture `assets/app/mark-full.png`, `.ff-mk` | only the foot read them |
| "Created by", "File made", "Made with ...; all rights reserved" (step PF10's line, decision 4427): code, `.ff-by`, the values `by`, `made`, `own` | the Admin Control row's line named the first (its words in three languages rewritten); the manual's guard named the last |
| The line about the app and the holder "Madav Studio" in `portal.config.json` | the start of every theme's foot: now `rights` "Madav PLLC" alone |
| Settings' fields About, Website, Rights and the links, with their words in three languages; `foot` in `portal.site`, in the store's `siteClean`, `BUILT_FOOT`, `footNow` and the foot written again into the page's first script | the walk blocks DM2, BR1 and observation 457; the manual's entry (now "Set the app's web address"; a new entry "Set the foot of a downloaded page") |

Kept: the Admin Control row "The foot of a downloaded page" (`ffoot`), the row Foot of the section, `foot` in the company's settings as the
start of every theme's foot (another company sets its own holder, line, website and links there).

## 4. The once-only carrying
- `siteCarry` (`templates/shell/themes.js`) runs as the page opens, before a theme is read. If `portal.site` still holds a foot, its words go
  into the default theme's `file` and out of `portal.site`, the address staying. With nothing left there it never happens again; no mark is kept.
- A word the theme's section already says stays the theme's; words equal to the build's are not carried.
- A backup made before (Restore, Continue from my drive) and settings a shared store still holds in the old form go the same way.
- With the built-in look (Standard) as the default, which holds no sections, the words make a theme "My theme", the default, as any setting in
  force did before; its band is marked "Set its own", so the front page looks the same.
- If the browser refuses the write, the words stay where they are and are carried at the next opening. A line in Activity says where they went.
- Proved in the walk block: carried, opened again without a change, an older copy put back over a theme's own word, and Standard as the default.

## 5. Where the code is
- `templates/filelook.js`: `foot`, `footOf`, `footKeep`, `footSet`, `fileKeep`. `templates/shell/views.js`: `footHtml`, `fileBar`, `wearKey`, the
  report's foot. `templates/shell/settings.js`: `siteOpen`. `templates/brand.js`: `siteClean`, `siteFoot`. `templates/shell/themes.js`:
  `footInto`, `siteCarry`, `coTake`. `functions/api/store.js`: `siteClean`, `file`.
- `templates/editor/sections.js` (the section `file` alone): `footNow`, `ftLinks`, `footPut`, `footSet`, `footSecs`, `ovFile`.
  `templates/views/lib/widgets/cards.js`: the row `tfile`. `templates/shell.css`: `.ffoot`, `.fs-data`.
- `templates/register.json`: the line of `ffoot` in three languages; the list `sects` and its kept keys unchanged.

## 6. For the owner to confirm
1. **Slides downloaded as a web page have no foot**, as before; only their logo went. A foot there would be a new thing.
2. **A PDF report of pages in several themes** takes the last sheet's theme, since that is where the foot stands.
3. **Follow Basics lets the typed words go**, as it does for every section; one Undo brings them back.
4. **The web page of a theme's own band** still shows whatever logo the band holds: it is the theme's Hero, not the file's.

## 7. Checks
- The walk block "TH-F: a downloaded file without the logos" on `.test/index.html` and `site/index.html` (in `tools/walk-app.json`), at 1440 by 900
  and 390 by 844, light and dark, with bars for scrolling that take room.
- Brought to the step: the blocks DT4, "A dashboard downloaded as HTML", "The foot of a page downloaded as HTML", "The app's web address and the
  foot in Settings", CS1 (431), Observation 457; `tests/test_filefoot.py`, `tests/test_site.py`, `tools/check-filelook.mjs`, `tools/check-store.mjs`.

## 8. Limits
- The language of the date is the app's when the file is made; a file opened later in another language keeps it.
- The words a person types (About, a link's name) are shown as typed in every language.
- The full walk was not run (by the rule).
