# 5550. A downloaded file shows no logo of the app; its foot is one line, and its words are the design theme's

## Date

22 December 2026

## Status

Accepted

## The owner's words

Observation 473, with a screenshot of a theme's section Downloaded file: "Remove everything highlighted in the red box: top logo on the
bottom, created by logo in that section. In the dates, just show dates. Remove the text called "file made" and the box in green. Just show
Ccopyright 2026 Madav PLLC". How far it goes: "Every download, delete". The fields then in Settings: "Good catch. Move this footer section
from settings into theme download file right panel." The website and the links: "On the right side, in green links, instead of showing one
below another, show links next to each other." Released for building: "complete". It replaces the wish of 18 December 2026 (step BR1).

## The decision

- 5550: the foot of a downloaded page is one line: the day the file was made, the date alone, at the left; "Copyright <the file's own year>
  <holder>" at the right. The holder is the settings' `foot.rights` ("Madav PLLC"), never typed in the code. The app's logo in every file's
  bar and foot, the words about who made the file, the word before the date and the picture only the foot used are deleted from the code,
  the settings, the word lists and the checks. Slides downloaded as a web page carry no logo of the app any more, in the bar or as data.
- 5551: the date is written in the language in use when the file is made. "Copyright" is the same word in the three languages.
- 5552: the foot's words and links (About, Website, Rights, up to six links) are the design theme's, in its section Downloaded file: the
  card The foot and a card a link, a row of the one card table (`tfile`). They are kept inside the section's own value `file`, so the core
  engine's table and its kept keys are unchanged; only what differs from the settings' is kept.
- 5553: a file takes the foot of the theme its dashboard or slides wear, the default theme's where they wear none. A PDF report of several
  pages has one foot, on its last sheet: that of the theme this sheet's page wears.
- 5554: what somebody typed in Settings before is carried once into the default theme as the page opens and is then gone from Settings, so
  there is no mark to keep and nothing is carried twice; a word the theme says itself stays. While the built-in look is the default,
  which holds no sections, the words become a theme of the user's (the rule `thRead` always had for settings in force), its band marked
  "Set its own" so the front page looks as it did. A backup of before and settings shared in the old form are read the same way.
- 5555: Settings keeps the app's web address alone; its row and window are named "Web address".
- 5556: the website and the links are one row at the right, wrapping where the room is too narrow by the row's own wrapping, with no width
  of a window named, so the sample in the panel and a file follow one rule.
- 5557: the sample's data is as wide as its own room, the bar for scrolling left out, so nothing in it is wider than its box.
- 5558 to 5564: not used.

## What follows

A file downloaded before keeps what it shows. Slides downloaded as a web page have no foot, as before. The core engine's row `ffoot` keeps
its place and its switches; its words no longer promise the app's mark.
