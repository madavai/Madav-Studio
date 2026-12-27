"""The fonts the portal carries inside the page: Poppins, a reader's choice in Settings (assets/fonts/).

Gives the @font-face rules with the font files inside them, so the page needs no network and shows the same
letters on every computer. The rules go at the top of the shell's stylesheet (the marker /*@fonts*/ in shell.css):
a font declared there is also available inside every view's shadow root.
"""
import base64

from ..paths import ASSETS

FONTS = ASSETS / "fonts"
FAMILY = "Poppins"
WEIGHTS = (300, 400, 600, 700)
MARK = "/*@fonts*/"


def css():
    rules = []
    for w in WEIGHTS:
        f = FONTS / ("poppins-%d.woff2" % w)
        if not f.exists():               # a missing file: that weight falls back to the next font in the list
            continue
        rules.append('@font-face{font-family:"%s";font-style:normal;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format("woff2")}'
                     % (FAMILY, w, base64.b64encode(f.read_bytes()).decode("ascii")))
    return "\n".join(rules)
