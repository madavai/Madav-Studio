# PS1, the record: presenting and slides as people know them

Built from `docs/briefs/PS1.md` on `claude/s17-PS1`. Decisions 5930 to 5949.

## The points in my own words, before a line was written
- **P69**: every thing on a slide has one row Appears: With the slide, On the next press, After the one before. It writes an ordinary step. A slide with no strip keeps its steps out of sight, and nothing has to be placed first. In the show the thing is not there until its press, and Back takes it away again.
- **P70**: a text of two points or more has Point by point under Appears: one step a point, the text stays one text, and the points before stay.
- **P71**: How it comes and How it goes stand under Appears, in the pictures that play today (`se`), without a strip; reduced motion shows the end at once.
- **P86**: a strip of notes under the slide while it is edited, for the cover and the closing too; open or shut stays from slide to slide; it grows with its words; Undo and Save hold them.
- **P17**: Hide this slide and Show this slide in the strip's right click and three dots, by the one eye (`hide`).
- **P27**: the number printed is the strip's own; the cover has none and is not counted.
- **P28**: a part Footer of the theme's Main: words, and a date (the day it is shown, a day typed, none); a switch on one slide takes it away.
- **P19**: every small slide draws its charts live as it comes into view, once, kept until the slide changes.
- **P37**: the one find bar over a whole presentation: texts, tables, notes; one Undo for Replace all.
- **From the review of PW1**: F36 (one count: done with P27), F37 (a hidden slide in no file, said), F39 (a wrong number said for two seconds, Escape clears first).

## What was asked, and the answers in force
Asked of the coordinator on 24 December, each by its recommended answer, with two words of theirs: a full strip never fails (the tenth press is kept out of sight and said), and the switch "On
the cover" stays, off to start with. The six lines of `templates/findbar.js` were allowed by name (`o.rules`, `o.how`).

## What was built, and where
- Appears: `canvas/appears.js`, `editor/appear.js`; the notes: `editor/saynotes.js`; hide and the one count: `shell/decks.js`; the footer: `editor/foot.js`, `canvas/renderer.js`; small
  slides: `shell/slides.js`; find: `templates/deckfind.js`; the files: `deckfile.js`, `present/export.js`, `filecut.js`.
- The pages: `docs/adr/5930-…`, `docs/adr/5940-…`.

## The budget it nearly broke
The unit suite's budget on calls was over (moving a thing 37,349 calls, the ceiling 36,000): each number of the strip looked its slide up in the whole list, and each row of the new card asked
for the chosen thing the same way. Both are looked up by a plain loop now, and the strip counts once: 27,659 calls, less than main's 32,497. The three ceilings are lowered to it.

## What the ten hand presses found (24 December, before "ready"), each mended
- Present showed a hidden slide when it was the one in hand, or when every slide was hidden.
- A long footer was cut through its letters, and a day that does not exist was taken.
- Replace all threw away the steps made before it on the slide in hand; a word in a hidden thing was left alone without a word.
- The step in which a thing goes got a new name at every change, so an undone slide was not the very slide it had been.
- The find took over a chosen table's own bar, and a phone had no way to it.
- Appears stood before a table's Look, which the owner chose as its first card.
- The Download window was half English in French and Spanish, and turned a person's own title.

## Limits
- Two tabs open on one presentation: the app reads its slides and notes once a tab, so the last one to write wins (as before this step).
- The home's tiles keep the chart's sign.
- A downloaded page has no bar of its own to find with: the browser's Ctrl+F does it.
- A chart's words are not searched.
- In a PDF the footer's day is the day the PDF was made.

## What the review's hand press found (24 December 2026: F243, F244, F245), each held by the walk's block "PS1"
- F243: a screen that opens takes the keys (`firstFocus`), but never from the bar that finds (`PORTAL.deckfind.typing`): it led there while its word is typed.
- F244: a slide before the open one hidden or shown draws the open slide again when its number changed (`E.pgAt`, `onHist`).
- F245: Ctrl+Z in a field that holds a day is the app's Undo, never the browser's, which took letters back in another field; a day typed in one go is one step.
