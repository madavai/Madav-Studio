# 5885. A title is never cut, and what else a trial of the presentations asked

## Date

24 December 2026

## Status

Proposed

## The owner's words

The deep dive's "Faults met on the way" (`docs/briefs/dive/presentations.md`) and the brief `docs/briefs/FX27.md`: "A title is never cut: a long title
takes a second line, then shrinks, by the show's own rule, everywhere"; "Ctrl+Z while typing takes back the last words, not the new text box"; "it takes a
free corner, by one rule, and none is free: the cover and closing alone"; "The ground of a slide is one colour".

## The decision

- 5885: how large a slide's title and subtitle are written is one rule, `PORTAL.canvas.headFit`, for the slide edited, read and presented, its small
  pictures, the downloaded page and the presentation file. With no subtitle a title too long for its line takes a second line over both places at 86
  hundredths of its size (the show's own rule), then shrinks; with a subtitle, or with something else in the way, it shrinks on its one line down to
  two thirds, then takes more lines. A line taller than its box stands where nothing is in its way. Nothing of a title is hidden by its box any more. In
  the presentation file the words are measured a fifth wider, since its reader may write them in another font.
- 5886: the words in hand have a line of Undo of their own while they are typed (a word, letters taken away, a paste, a look given to words). Left, they are
  one step of the document's line, as before. A new text with no word left goes away at the next Ctrl+Z, and nothing before it is taken back. One rule for
  a text, a shape, a title and a table's cell.
- 5887: Ctrl+A on a slide's editing screen chooses the slide's own things that show, never a part of its theme (one is chosen by itself, as before); on a
  dashboard, where one tile is chosen at a time, and on a theme's overview it does nothing.
- 5888: a paste that brings nothing is answered by the one paste rule: the line "slide" of `PLACES` in `templates/pasteany.js`. Bare words bring nothing there
  yet (`words: false`); step 6 of the ten changes that line.
- 5889: the code to the live version stands in the first free corner of a file's slide: the foot's right, the foot's left, the top's right, the top's left.
  A thing as large as the slide is its ground. A slide with none goes without, and then the cover and the closing carry the code, leading to the first slide.
- 5890: a white slide is presented on white in the light app. In the dark app the show keeps the reader's dark face, as `docs/reference/canvas.md` has it
  (asked of section 17's coordinator and answered so: only the light one becomes white).
- 5891: the insert bar folds again whenever "Insert a figure" comes or goes; on a narrow window it starts under the slide's pager, wherever that ends.
- 5892: each key that gives something to all slides says what it gives; the line under a theme's rail for later capabilities leaves the screen, the Help and
  the words. The rule it spoke of (a capability declares its section in the core table) stands.
- 5893: a slide brought in from a presentation file is named by its own title's words, never by its largest text; with none it is "Slide N" by its place.

## What follows

Nothing kept is changed: a title keeps its words and its size in the slide; how large it is written is worked out each time it is drawn.
