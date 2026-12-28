# 5110. A slide's pager on a tablet's bar

## Date

21 December 2026

## Status

Accepted

## The owner's words

"Off the slide, pager up" (observations 442 and 443, IMG_0591: the red lines round the band between the top bar and the slide, empty
but for the pager "‹ 3 / 19 ›"): "a slide read shows its pager "‹ n / N ›" on the bar's row, and the row it had of its own goes, so the
slide starts higher".

## The decision

On a tablet (`PORTAL.phoneNav`, wider than 640) the bar shows the page's pager: `#portal-pager` (‹, the count, ›), painted by `pgPaint`
in `templates/shell/bar.js`, stands first among the bar's keys wherever the page shown has a first line's `.slv-pager` (a slide read,
`templates/views/lib/slide.js`; a cover or closing read, `templates/views/home.js` `endPage`). Its count is the page's, its arrows lead
where the page's lead and are greyed where the page's are; the page's own pager stays in its root (5110). The first line, which on a
tablet holds the pager alone (the bar's tools stay on the bar there), is hidden (`.xp-top[hidden]`) and given back as soon as the width
is a phone's or the screen a computer's (5111). A phone keeps its first line with the pager, a computer its pager and the page's tools
(5112).

## What follows

On a phone the same first line holds the pager alone too; it is left as it was (the owner's choice named a tablet). The walk's block
"Observation 443" holds the bar's pager, its arrows, a cover's pager and the line gone at 1024 by 1366, 1366 by 1024 (dark) and 820 by
1180 with touch, and a phone and a computer unchanged.
