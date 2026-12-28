# 5252. The band's panel on a tablet, a pop-up in the middle with a live preview

## Date

21 December 2026

## Status

Accepted

## The owner's words

Observation 454 (an iPad, the band's panel in the middle over the tiles, the band out of sight above), first chosen "Band stays in
view"; then with observation 455 ("The pop-up screen has to be in the center of the screen, and when the user is working on that, only
that screen changes, not the background"): "Centred, page still", with a live preview of the band inside the panel.

## The decision

One rule, `PORTAL.popMid(card)` (`templates/shell/head.js`, its look shell.css "a pop-up in the middle"), stands a card in the middle of
the visible screen between the bar and the tab bar (the visual viewport, so above a keyboard), 540 wide at most, scrolling itself, and
holds the page behind still while it stands (`html.pop-still`, overflow hidden on the viewport alone so the sticky bar stays; a wheel or
touch move outside a scrolling part of the card is not taken). On a tablet (`PORTAL.tabletNav`) the band's panel asks it
(`heroMidOn`/`heroMidOff` in `templates/views/home.js`), and shows at its top a live preview of the band (`heroPrev`): a
copy of the band as it stands, in a root of its own with the home's stylesheet, nothing in it acting, drawn again once a frame after any
change of the band (a MutationObserver on the home's root while the panel stands). This replaces observation 447's panel from below on a
tablet (decision 5152's place); a phone and a computer are unchanged. A first try held the page with overflow hidden on the body too: the
sticky bar then scrolled away with the page, so the hold is on the viewport alone.

## What follows

Observation 455 for every other pop-up of the app is a later step: each pop-up asks `PORTAL.popMid`, no rule of its own.
