# 5140. The home's wordmark deleted from the top bar

## Date

21 December 2026

## Status

Accepted

## The owner's words

"Remove madav logo from top" (observation 446, IMG_0588: the red ring round "MADAV · built to think with you" beside the M mark);
how far: "Delete from the code".

## The decision

The band's logo that stood beside the M mark on a phone's and a tablet's home top bar is deleted from the codebase: the image
`#portal-logo`, its painter `lgPaint` and its state `LG`, `PORTAL.shell.barLogo` (`templates/shell/bar.js`), the home's call that handed
it the band's logo (`templates/views/home.js`), its style `.bar-logo` (`templates/shell.css`) and the walk's check of it. It had no words
of its own (its `alt` was empty), so no language loses an entry. The bar keeps the M mark and its keys; the home's bar still shows no
word (`html.bar-home` and its rule hiding the crumbs stay, painted now by `hmPaint`, which only sets that class).

## What follows

It replaces observation 371's "A: M and MADAV" for the wordmark (the M stays). The band itself keeps its logo on the home; a computer's
bar is unchanged. The walk's block "Observation 446" holds that no `#portal-logo` or `.bar-logo` is drawn on a phone or a tablet and
that the M and the word's hiding stay.
