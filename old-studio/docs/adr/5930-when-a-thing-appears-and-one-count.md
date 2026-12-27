# 5930. When a thing appears, the notes under the slide, and one count

## Date

24 December 2026

## Status

Proposed

## The owner's words

"Build the ten steps" (23 December 2026). "What good looks like" of the points P69, P70, P71, P86, P17 and P27 in `tests/points.json`, and the brief
`docs/briefs/PS1.md`: "Appears is the steps that are there"; "Notes are the notes of today, in a better place"; "Hide is the eye of the presentation's
page, one value". The questions of the step were answered by section 17's coordinator on 24 December.

## The decision

- 5930: when a thing appears is a row on the thing (With the slide, On the next press, After the one before; Point by point for a text), and what it writes
  is ordinary steps, by one pure rule, `PORTAL.canvas.appears`. A slide with no strip keeps them in a strip that is never drawn (`by: "rows"`); a slide with
  a strip shows them on it. No second engine, no list of animations.
- 5931: what waits, waits only where the slide is presented: the show, the presenter view, Preview, the downloaded page presented. Read, printed, small or in
  a PDF everything stands.
- 5932: a thing that goes, goes with the press after the one that brought it; where none follows it has one of its own (`ex`).
- 5933: a strip that shows holds nine steps. "On the next press" never fails there: the tenth press works, is kept out of sight (`un`), and the panel says so
  in one line. Sixty presses a slide at most.
- 5934: the ways a thing comes and goes unfold under their row as small pictures that play under the pointer; a way the thing cannot take is greyed and says
  why. On a dashboard's tile too. The Steps window keeps the same ways as its cards.
- 5935: the notes stand under the slide while it is edited, for the cover and the closing too (`cover-<presentation>`, `closing-<presentation>`). They grow
  with their words, stay open or folded from slide to slide, and a visit to them is one step of Undo. On a phone they are one line that opens. They are not in
  the panel any more. SF2 stands: into a file only by the switch.
- 5936: a hidden slide has no number, a crossed eye stands in its place, and the others count on without a gap. It replaces "its number kept" of step U15d.
- 5937: one count (`PORTAL.shell.decks.count`, `counts`) is asked by the strips, the list of everything, a slide read, edited and presented, the show's bar and
  list, the presenter view, a number typed in the show and the files. A cover and a closing have no number and are not counted. The switch "On the cover"
  stays and starts off; on, the cover is counted and prints its number (`onc`). What was kept under the old name (`cover`) was the house's own start and reads
  as not chosen. It replaces decision 24.
- 5938: in the Download window a hidden slide starts out of the file and can be ticked.
- 5939: a switch, a slider or a round choice pressed in the panel no longer keeps Ctrl+Z to itself: only a field that is typed in does.

## What follows

The rules: `docs/reference/canvas.md`, `editor.md`, `present.md`, `deckfile.md`, "step PS1". The checks: `node tools/check-appears.mjs`, `tests/test_appears.py`,
the walk's block "PS1", and the points' own presses. `site/` holds it.
