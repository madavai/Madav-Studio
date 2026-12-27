# 5955. What the room sees is the slide as it is, and words typed stay steps of Undo

## Date

24 December 2026

## Status

Proposed

## The owner's words

`docs/briefs/dive/done.md`: "I want to make sure once all of this deep dive points build is completed, it should work like what we want it to work, not just that the UI looks like the
feature". What a reviewer who built none of it met on P30, P35, P36 and P78 is the brief, `docs/briefs/FX30.md`: "nobody may see a stale word, from any edit"; "the limit rises to 200, and it is
said as it is reached"; "Every step undone comes back".

## The decision

- 5955: a page's host is out of sight from the moment it is made until its page is shown, and the show fits the one page that shows (`S.reframe`), never every host in sight. The
  presenter's window woke the dashboards' view for its small charts; that host stood in sight for a moment and the show laid its title, the slide's old name, over the slide's.
- 5956: a slide's title holds 200 letters wherever it is kept, copied or brought in (`SL_TITLE`). When it is full only what is new gives way; the words that stood stay, and it is
  said as the last letter is typed. The same for a subtitle (160) and a cover's line (120). A slide's name keeps its 80.
- 5957: words typed and then left stay steps of the document's one line, a word at a time, on a slide and on a dashboard's tile (`line.words` of `PORTAL.history`); what was taken back while
  they were typed is on its Redo. The words of one typing count as one of the line's fifty steps, so a long text takes no older step away. A table's cell stays one step, as a sheet's is.
  This replaces the half of 5886 that made them one step.
- 5958: "Shrink text" is worked out in a small picture too, by the one rule, as soon as the picture is laid out in the page; the copy kept takes it over.
- 5959: the panel says the size words are drawn at where the slide makes them smaller ("24, drawn at 18 pt", and under Size). The frame of a title is as high as its words where they stand
  taller than its box. Beside "As the Look has it" a card's
  head says its first value alone, so it stands on one line and no word is cut.
- 5960: what is drawn on the app's dark face is told so (`night`): a title there wears the brand, as the show writes it, and the chips of a slide's steps stand on the face's own raised ground.
  A slide with a dark ground of its own is unchanged.
- 5961: a chart's title on a slide is the slide's own words in every language, also where it reads as the title the app would give. On a dashboard step FX26's rule stands.
- 5962: the pen's lines stand in the presenter's window as they are drawn. In a window of 641 to 899 pixels its keys stand in one row under the clock and the slide is as large as
  leaves Back and Next in sight.
- 5963: Ctrl+A does nothing where nothing is chosen (read, in the show, in the presenter's window); Blank the screen sends the show's bar away at once; the message of the full screen goes with the show.
- 5964: a slide's name does not follow its title. The brief asked it; the owner's choice of 11 December 2026 stands (observation 48: "Name and title are always two separate things"),
  and only the owner changes it.

## What follows

Nothing kept is changed. A title of more than 80 letters opened in a page built before this step is cut there to 80 as that page keeps it.
