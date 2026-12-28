"""Writes the four presentation files made for the tests (task T1; the owner's observation 61): tests/templates/Dial.pptx,
Agenda.pptx, Collage.pptx and Corner.pptx, from `tests/richdecks.py` (what each holds is said at its head). The same call always gives
the same bytes. Run it again after changing a builder there:

  python3 tools/make-richdecks.py
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from tests.richdecks import DECKS  # noqa: E402


def main():
    for name, make in DECKS.items():
        out = ROOT / "tests" / "templates" / (name + ".pptx")
        out.write_bytes(make())
        print("wrote", out.relative_to(ROOT), out.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
