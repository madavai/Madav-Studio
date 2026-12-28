# 5280. The band one colour to its edge on every screen

## Date

21 December 2026

## Status

Accepted

## The owner's words

On the band's glow, which decision 5251 took off a tablet and left on a computer: "Remove on computer too".

## The decision

The home band's glow (`.brand.front::after`, a circle of the brand colour at the band's right end) is not drawn on any screen, and its
rules are deleted from `templates/styles/portal.css`: the circle, its form while the band is arranged, the exception for a band with a
colour of its own and the exception for a tablet. A phone loses it too: it showed no strip there, but it lay over the band's title and
tinted it; compared side by side in light and dark, the band without it reads cleaner and matches the other screens.

## What follows

A band with a colour or a gradient of its own is unchanged: it never had the glow. A person who wants a lit band gives it a gradient
(The band > Ground).
