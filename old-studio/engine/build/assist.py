"""The assistant (piece 9 of the studio, "A place for Madav.ai"): block as-data.

What an assistant is told and the tools it is given are one file, templates/assistant.json. The page carries it (block
as-data) for Claude inside the Claude artifact and for an assistant of the page that holds the app; the build writes the same
words beside the page (site/assistant.json), where the function at the web address reads them (functions/api/assist.js).
With them the block carries the origins of the pages that may hold the app and talk to it ("assistant": {"hosts": [...]} in
the company's settings, engine/company.py). No model is built in; nothing here is a key or a secret.
"""
import json

from .. import company
from ..pages import write
from ..paths import ROOT, TEMPLATES

BLOCK = "as-data"
NEEDS = ()
FILE = TEMPLATES / "assistant.json"
CONNECTOR = ROOT / "madav" / "madav-connector.js"


def spec():
    """What the assistant is told (its lines), what one asked with no tools is told ("alone"), and its tools, as the file gives them."""
    raw = json.loads(FILE.read_text(encoding="utf-8"))
    if not all(isinstance(raw.get(k), list) for k in ("system", "alone", "tools")):
        raise SystemExit("templates/assistant.json must hold \"system\" and \"alone\" (lines) and \"tools\"")
    return {"system": raw["system"], "alone": raw["alone"], "tools": raw["tools"]}


def connector(site):
    """The one file by which the page speaks with Madav when it stands in Madav's window (madav/madav-connector.js, from the
    Madav Product Kit), written beside the page as it is: the page asks for it there alone (templates/assist.js), so no other
    copy of the page loads it, and the page as one file never carries it."""
    write(site / CONNECTOR.name, CONNECTOR.read_text(encoding="utf-8"))


def data(artifact=False):
    out = spec()
    out["hosts"] = company.settings()["assistant"]["hosts"]
    return out
