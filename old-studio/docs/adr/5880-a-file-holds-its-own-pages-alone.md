# 5880. A downloaded file holds its own pages alone

## Date

23 December 2026

## Status

Proposed

## The owner's words

None: a fault, found by the data build's deep dive (`docs/briefs/dive/presentations.md`, fault 1: "Private words leave with a file for others").

## The decision

- 5880: what goes into a downloaded HTML file is one table of names, each cut to the pages of the file (`PORTAL.filecut`). A name that is not in it stays out. The other way, a list of what to leave out,
  lets every later kept thing into every file until somebody thinks of it.
- 5881: what is written about a presentation as a whole (a note, an action on its page) goes only into a file that holds the whole presentation; an action with no page goes into none. The other way,
  with any of its slides, tells the receiver of two slides about the rest.
- 5882: the front page as arranged, the folders and the documents' own icons go into no HTML file: none has a home. The default design theme goes only where a page of the file wears it or plays its
  cover and closing; it may hold words of its own.
- 5883: the speaker's notes of the chosen slides stay in the HTML and the presentation file, as before. Whether they should, and who says so, is the owner's. (Since decision 5898 they go along only where the Download window's switch is on.)

- 5884: a presentation's file carries the figures its live charts read, added up to the groupings those charts name, so the charts work as in the app. The other ways: each chart as a picture (nothing to click, filter
  or play), or the source's rows (every row and column of it in a file for others). The months always go along, since every chart says its period and the show has a handle of time.

## What follows

A step that keeps something a file has to show writes its name into the table with its cut. A file downloaded before is not changed by this.
