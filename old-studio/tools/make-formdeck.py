"""Writes tests/templates/Forms.pptx: a slide template whose cover holds a presentation program's common forms (audit 2.3).

It is LibreOffice's Focus template (tests/templates/Focus.pptx) with, on its cover, every common preset form the reader draws as
itself (triangles, a diamond, polygons, a chevron, block arrows, stars of 4 to 32 points, callouts, a cloud, a plus, a heart, a
donut, an arc, a pie, a chord, a frame, cut and rounded corners, a teardrop), a form it does not know (a moon, drawn as its box
and named), a heart filled with a picture, an oval filled with a pattern, a table drawn by its own style (with a cell over two
columns) and a chart (drawn as its box and named). The same deck is made by `forms()` in tests/decks.py, which the tests use.

  python3 tools/make-formdeck.py
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from tests.decks import forms  # noqa: E402

OUT = ROOT / "tests" / "templates" / "Forms.pptx"


def main():
    z = forms()
    import zipfile
    with zipfile.ZipFile(str(OUT), "w", zipfile.ZIP_DEFLATED) as out:
        for n in z.namelist():
            info = zipfile.ZipInfo(n, (2026, 12, 7, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            out.writestr(info, z.read(n))
    print("wrote", OUT.relative_to(ROOT), OUT.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
