"""The icons of the one icon picker (plan step S11c; the owner's observation 17): block ic-data.

The package the owner sent (assets/icons/madav-icon-picker/: 2,176 Lucide icons, each with its animation and the words it is found
by; LICENSE.txt kept with them) is the data of the app's one icon picker (templates/icons.js, PORTAL.icons). Its data file is 1.6 MB
of text: the page carries it compressed (gzip, then base64, about 0.3 MB) and unpacks it the first time an icon is drawn or the
picker opens. A downloaded file carries only the icons it uses, written plainly (templates/shell.js, `portalHtml`).

The five Madav brand marks (task T1; the owner's observation 62: "add attached icons as part of the icon picker list, as part of the
application core") are part of the same data: their package (assets/icons/madav-brand-icons/, LICENSES.txt kept with them) gives them
in the picker's own format, and `icons()` puts them first, so they lead the picker's grid as its Brand group and are found by "Madav"
or "brand". They are filled shapes: colour and animation act on them, a line's weight does not.

The same input must give a byte-identical page on every system, and a compressor's bytes are not promised across versions of zlib:
so the compressed data is kept beside the package (icons.pack.json, with the digest of the data it was made from) and read from
there. When the package's data changes, the build makes the pack again and writes it; tests/test_icons.py holds the pack to the data.
"""
import base64
import gzip
import hashlib
import json

from ..pages import write
from ..paths import ASSETS

BLOCK = "ic-data"
NEEDS = ()
HERE = ASSETS / "icons" / "madav-icon-picker"
SOURCE = HERE / "madav-icon-data.js"
PACK = HERE / "icons.pack.json"
BRAND = ASSETS / "icons" / "madav-brand-icons" / "madav-icon-data-delta.js"


def _read(path):
    text = path.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"):text.rindex("}") + 1])


def brand():
    """The Madav brand marks, in the picker's format: [[name, how it moves, its animation, its shapes, its words], ...]."""
    return _read(BRAND)["icons"] if BRAND.exists() else []


def icons():
    """The picker's data: { v, hand, icons: [[name, how it moves, its animation, its shapes, its words], ...] }: the brand marks
    first (their group), then the package's icons as it gives them; a name the package already has is not given twice."""
    d = _read(SOURCE)
    first = brand()
    names = set(i[0] for i in first)
    d["icons"] = first + [i for i in d["icons"] if i[0] not in names]
    return d


def plain(d=None):
    """The data as one line of JSON: what the pack holds compressed and what the page unpacks."""
    return json.dumps(icons() if d is None else d, ensure_ascii=False, separators=(",", ":"))


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def pack():
    """The compressed data, from the pack kept beside the package while it was made from this data; else made again and kept."""
    text = plain()
    of = digest(text)
    if PACK.exists():
        kept = json.loads(PACK.read_text(encoding="utf-8"))
        if kept.get("of") == of and isinstance(kept.get("z"), str):
            return kept["z"]
    z = base64.b64encode(gzip.compress(text.encode("utf-8"), compresslevel=9, mtime=0)).decode("ascii")
    write(PACK, json.dumps({"of": of, "z": z}, separators=(",", ":")) + "\n")
    return z


def data(artifact=False):
    d = icons()
    return {"v": d.get("v", ""), "n": len(d["icons"]), "z": pack()}
