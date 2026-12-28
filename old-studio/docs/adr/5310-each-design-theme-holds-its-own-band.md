# 5310. Each design theme holds its own band

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 430: "Propose to me an idea where the design theme for slides, hero section, dashboard, data, or tomorrow, whatever capability
you bring in, I should be able to design at one place ... so that the user designs at one place and everything follows from there." Chosen:
"The theme each one wears" (which hero shows: the home shows the default theme's hero) and "Keep it, edits save to the theme" (the band's
pencil stays; a change made on the band in place is saved into the theme the page wears). The engines' review: a theme is renamed through
`PORTAL.inplace`; choosing a theme is "The dropdown everywhere". Step DT2 of `docs/briefs/DT.md`.

## The decision

- 5310: the band in force is the default theme's, kept under the name the band always had (the record `hero`), exactly as the default
  theme's values and files are `portal.company` and `company`. So the one band kept before this step is the default theme's band with
  nothing moved and nothing lost, and the home, step FX3's wait at the start, a downloaded file and a backup need nothing. Every other
  theme's band waits with that theme's files (`hero` of its record `theme:<id>`); the built-in look's, while another theme is the default,
  under `theme:std`, which holds nothing else. `thDefault` swaps the two bands as it swaps the files. No new kind of record is made, so
  nothing of `keyOf`, `follow` or `TAIL` is touched.
- 5311: the band follows its theme's Basics until it sets its own. Following keeps nothing; "Set its own" is the mark `own` on the band's
  record. Following, a band with no ground of its own stands on the theme's dark shade of its Brand colour, the house's logo box shows
  Basics' logo (where Basics names none, the theme's main logo, as every band showed it), and a band never arranged writes its name in the theme's Title font; what a band sets itself (a ground, a file in a box, a
  text's own font and colour) always comes first. Setting its own, it stands on the house's ground and shows the theme's main logo, as
  every band did before. The built-in look follows nothing.
- 5312: on the first load after this step, once per browser (`portal.bands`), the band of a default theme of one's own is marked "Set its
  own" (a band never touched gets a record that holds the mark alone), so it looks exactly as it did; nothing changes by itself. A backup
  made before the step is marked the same way when it is restored. A new theme, and a copy of the built-in look, follow Basics.
- 5313: the section Hero of a theme's editing screen is the same screen in the mode `hero` (observation 458), opened over the theme's
  screen with the theme's rail kept at its left; no second editor of the band. What is pending in the theme is kept first, as on leaving;
  a fresh page the theme's changes wait for is carried along and given when the theme is left. Each side keeps its own line of Undo.
- 5314: one opener, `PORTAL.shell.hero.open`, for the front page's pencil and the section Hero: the band of the theme the page wears (the
  default) or of the theme named; what the screen keeps is written into that theme (`bandPut`), one write after another (`bandQ`), and
  every reader of a theme's files waits for it.
- 5315: Settings > Design themes is a grid of cards, each with the theme's band on top and its slide cover under it. The cover is the
  theme's Cover page as designed; a theme with no cover page, or whose cover is a file of its own left as its file has it, shows its main
  page. The list's own ids and classes are kept. A theme is renamed where its name stands by `PORTAL.inplace.edit`.
- 5316: what the default theme's band wears is written into the front page's block (`wear`: `deep`, `brand`, `face`; `logo` as before)
  and read by one pure rule, `PORTAL.filelook.given`, on the front page, in the shell and in every downloaded file; `PORTAL.filelook.band`
  answers the followed ground as the band's. A dashboard and its file keep showing the home's band until steps DT3 and DT4.
- 5317: a band stays this browser's: it is not sent with the default theme through the shared store, as the band never was.
- 5318: `PORTAL.workspace.add` brings a document's band with the document's default theme, among that theme's files, never in the place of
  the band the browser shows.
- 5319: a band is drawn small by one rule, `PORTAL.shell.hero.mini` (the canvas's renderer on a stage of the width the band was designed
  at, scaled to its box), for Settings' cards and the overview of a theme's Basics.

5320 to 5329 are not used.

## What follows

- DT3 (dashboards and data) and DT4 (a dashboard's file): a dashboard that wears a theme shows that theme's band; `PORTAL.shell.hero.of(id)`
  gives any theme's band with what it wears, `PORTAL.filelook.given` and `band` take it.
- The mark `own` and the block's `wear` are values of the workspace's document; `docs/workspace-contract.md` needs no new part.
- The shared store keeps no band. Should the owner want the default theme's band shared with everyone who signs in, it is a value of the
  store's `company` (its strict copy of the band's rule), a step of its own.
