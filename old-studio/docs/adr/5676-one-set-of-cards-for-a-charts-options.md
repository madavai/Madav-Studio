# 5676. One set of cards for a chart's options

## Date

23 December 2026

## Status

Accepted

## The owner's words

Observation 459: "I don't want separate engines... I want one engine for similar objects that is used across." On the audit EN1's row 7 (a
chart's options, made twice): "Same cards as panel". On row 23 (a tile's chart ideas), with rows 17 and 26: "Join all three". This page
holds step EN7, decisions 5676 to 5685.

## The decision

- **5676**: one file makes a chart's option rows, `templates/views/lib/widgets/optrows.js` (`PORTAL.optRows`: `pick`, `rows`, `cards`), from
  the engine's one description (`optsOf`). The editing screen's `chMenuRow`, `chOptRows` and `optCards` are calls of it, the window "A new
  chart" the other caller. A place hands its keys, its ids and how a list opens there, nothing more.
- **5677**: the window's cards are built by `PORTAL.panel.build` in the page, in a child of the window's root's host (`.wg-cards`), and its
  pane takes them by a slot. The panel's look stays in the shell's stylesheet alone: no copy of it in a view's root, which the page's
  weight could not carry. `PORTAL.away` and `PORTAL.win` follow a slot when they ask whether a press or the focus is inside.
- **5678**: the window keeps its steps before the options: Figures from and what a change of source said, the title, the gallery of charts,
  the chart, what is still missing, its two buttons. Its own fields, groups and styles are deleted.
- **5679**: what only the window had is in the description, so the panel has it too: a text's words (`note`; the form Text has the cards
  Text and Look), and the window's small print as hints said on hover.
- **5680**: the panel's rules hold in the window: a row that does not apply is not shown (it was greyed, its reason on hover); the cards
  have the panel's names and order (the filters third, folded, as "Filters of its own"); a fold is kept per kind of panel, the kind a
  dashboard tile's chart has (`tile-chart`); the cards are `PORTAL.panel.build`'s, not EN8's bare rows (`PORTAL.panel.rows`): the
  owner's word is cards.
- **5681**: a chart's forms are chosen from one list, `PORTAL.headDraw.forms`: each form's drawing, named on hover, six to a row. A chart's
  head, a block's kinds and a standard tile's own button ask it; the standard tile's list of words is deleted.
- **5682**: what a chart's ideas are asked with is the engine's `ideaAbout` and `ideaOk` (`widgets/reading.js`), for a dashboard's tile and
  a slide's chart. The ideas stay `PORTAL.ideas.forThing`'s; the same ideas show; step SP3's queue is untouched.
- **5683**: the guard holds the three (`chart_twins`, rule b of `tests/test_core_engine.py`), with `tools/check-optrows.mjs` and the walk's
  block "EN7". No entry of the allow-list.
- **5684**: seven words no screen says any more leave the languages' list; the hints are said in three languages; the manual's entries
  `millions`, `file-budget` and `file-whatif` name the cards, and the Help's drawn window shows them.
- **5685**: left alone: a table (the data build's files), the window's first question where no source is known, Needs attention, Review,
  Tell it as a story and Follow one thing.

## What follows

A new choice of a chart is a row of `optsOf` and a branch of `setKey`: it shows in the panel and in the window by itself. For the owner to
confirm, with what speaks for and against each: `docs/briefs/EN7-build.md`, "Calls made for the owner".
