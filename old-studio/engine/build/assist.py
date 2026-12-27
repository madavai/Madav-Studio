"""The assistant (piece 9 of the studio, "A place for Madav.ai"): block as-data.

What an assistant is told and the tools it is given are one file, templates/assistant.json. The page carries it (block
as-data) for Claude inside the Claude artifact and for an assistant of the page that holds the app; the build writes the same
words beside the page (site/assistant.json), where the function at the web address reads them (functions/api/assist.js).
With them the block carries the origins of the pages that may hold the app and talk to it ("assistant": {"hosts": [...]} in
the company's settings, engine/company.py). No model is built in; nothing here is a key or a secret.
"""
import json

from .. import company
from ..paths import TEMPLATES

BLOCK = "as-data"
NEEDS = ()
FILE = TEMPLATES / "assistant.json"


def spec():
    """What the assistant is told (its lines) and its tools, as the file gives them."""
    raw = json.loads(FILE.read_text(encoding="utf-8"))
    if not isinstance(raw.get("system"), list) or not isinstance(raw.get("tools"), list):
        raise SystemExit("templates/assistant.json must hold \"system\" (lines) and \"tools\"")
    return {"system": raw["system"], "tools": raw["tools"]}


def data(artifact=False):
    out = spec()
    out["hosts"] = company.settings()["assistant"]["hosts"]
    return out
