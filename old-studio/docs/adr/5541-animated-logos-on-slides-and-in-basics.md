# 5541. Animated logos on slides and in Basics

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 468: "In slides, adding a logo: why is it not allowing animated HTML logos to be added?" Told of their choice of 18 December
(observation 353: "Only in slides, do not allow uploading animated logos because the presentation does not support it") and what each way
costs, the owner chose "Allow animated logos". Released for building: "complete".

## The decision

- 5541: a slide's logo box and the logo in Basics take what the band's place takes, by the band's one reader (`PORTAL.shell.hero.pic`).
- 5542: the one rule (`PORTAL.filelook.htmlLogo`) reads a logo tag by tag and writes it again from a list of elements, in place of searching
  for bad words, which left some spellings through; an SVG file goes through it on the band too.
- 5543: the store holds the same text and applies it to what is saved and to what is served.
- 5544: a slide keeps an animated drawing inside itself, up to what a slide keeps (700,000 characters); a larger one is refused in words that
  point to Basics.
- 5545: in a presentation file a logo that moves is a PNG of its finished moment.
- 5546: the finished moment is the end of one that plays once, the last of the fullest moments of one that repeats.
- 5547: the PDF report prints the same still.
- 5548: an `.apng` file is kept as the PNG it is, so every place that reads a PNG reads it.

## What follows

- A logo kept before is read by the rule as it is used; nothing kept is rewritten by opening it.
- A new place that keeps a logo asks `PORTAL.filelook.logoSrc`.
- Not chosen: a script that draws a logo (it is removed, as on the band, and what it would have drawn does not show); the animated file
  itself inside the presentation file (a presentation program shows its first frame, often empty).
