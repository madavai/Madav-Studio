# FX24, the record: the show's bar comes on a click or a move of the mouse, and fades to nothing

Built from `docs/briefs/FX24.md` on `claude/s17-FX24`. Decisions 5848 to 5852: `docs/adr/5848-the-shows-bar-fades-to-nothing.md`. The rule in full: `docs/reference/present.md`, its last section.

## What was there
`wake()` in `present/mode.js` was called at the show's start, at every change of slide (`present/shapes.js`), at every event of the pointer and while drawing (`present/show.js`); 2.6 seconds later the bar stood at 12 %, the two keys at
25 %, both still pressable. A downloaded dashboard's own show (`viewer.js`) had a bar in a row of its own that never went.

## What stands now
- `PORTAL.showBar` in `templates/presenting.js` (the file the app and a downloaded file both carry since FX22): the one `wake()`, asked by a move, a click and the focus Tab brings, and by nothing else.
- `present/show.js` hands it the bar and the two keys, `viewer.js` its own bar. The old `wake` and its callers are out of the code.
- The fade is 1.6 seconds. The theme's steps for a transition end at 200 ms, so the fade is played by the rule itself, once for every show.
- The downloaded dashboard's bar stands over the page, so its page fills the whole screen.
- The Help's entry "Present a dashboard like a slide" says when the bar comes, in three languages.

## The two small things
- **NF5's red check**: the message is said, at the foot (`PORTAL.said`, step EN9); the check looked for it in the page. It reads it at the foot now.
- **"+ Sticker" by touch**: hidden by the style on the tiles of a presented dashboard, where there is no hover. With a mouse it stays under the pointer, and on a slide's chart nothing changes: a sticker put on in the show is for
  the moment (step TD4).

## Two walk blocks red on a tablet since #944 (the coordinator, 23 December)
- **"Observation 451"** (four checks) and **"BX4"** (one check, a tablet at 1180): the checks were behind. Since step FX21 (decision 5805) a tablet's dashboard holds its tools in its title row, and Full screen, Theme and Settings go into
  the three-line sheet, as a presentation's page does (observation 444). On ede8c3b4, before #944, Settings stood on the bar and there were no three lines at 1180. The first block presses the tab bar's own Settings on a tablet now;
  the second asks for the three lines at both widths and that their sheet holds exactly those three.
- **One fault of the app, older than #944**: a second press of the tab bar's Settings opened Settings again in place of shutting it, on a phone and a tablet: the one rule of a press elsewhere (`PORTAL.away`) did not know that key as
  Settings' own. It is handed as one now (`shell/settings.js`), and the block's "its own key still toggles it" holds it.

## The walk
- The block "FX24" (the test page and the app page's short list).
- No older check asked for the bar after a key; what they needed was a mouse: Playwright presses only what a press can reach, and the bar is gone until the mouse moves. `barUp` moves the mouse to a key of the bar before a check presses
  it; it does nothing while the bar stands.

## Limits
- The thin line of progress at the top stays, as before: the brief names the bar and the two keys.
- A card opened by its key alone (T) stands without the bar under it.
- Inside Dive in's own stage the mouse's pointer is not hidden.
