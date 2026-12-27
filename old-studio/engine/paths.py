"""Where things live. Everything else imports these, so the layout is defined once."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"          # normalized data: the contract between ingest and build
TEMPLATES = ROOT / "templates" # page code: shell.html (lists the parts), shell.*, views/*.js, styles/*.css
SITE = ROOT / "site"          # built pages people open: template + data (generated, not committed)
ASSETS = ROOT / "assets"      # photos and the emblem
SOURCES = ROOT / "sources"    # raw exports dropped here (not committed)
OUT = ROOT / ".artifacts"     # copies prepared for publishing as Claude artifacts (not committed)
CONFIG = ROOT / "portal.config.json"
START = ROOT / "engine" / "start"   # the empty form of each page that is kept by hand: what a company with no data file of its own starts from
