# 5251. The band one colour to its edge on a tablet

## Date

21 December 2026

## Status

Replaced by 5280

## The owner's words

Observation 453 (an iPad, the band's right end ringed): "on the hero section, why is there a separate color on the iPad hero section,
which is not there on phone?"

## The decision

Measured at 1024x1366, 1366x1024 and 820x1180 by touch, the band at rest and arranged, with its default ground and with a colour of its
own: the ground is one colour and an arranged band's stage covers the band's whole width (scaled from its `w0`), so neither is the
cause. The lighter patch is the band's glow, `.brand.front::after`: a circle 440 wide of the brand colour at 36 in a hundred, standing
60 past the band's right end. On a phone the compact band is about as wide as the glow, so it is lit almost evenly; on a tablet the band
is two to four times wider and the glow reads as a second colour around and past the picture. On a touch screen from 641 to 1366 the
glow is now not drawn (`display:none`, no new value), at rest and while arranged; a phone and a computer are unchanged. A band with a
colour of its own already had no glow.

## What follows

A computer's wide band still shows the glow, as before; if the owner wants the computer the same, it is one line more.
