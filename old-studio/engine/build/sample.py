"""Data for the design theme the sample content brings (block sm-data): the name, the brand colours and the logo of the
company the sample content is written for, read from the sample's own settings file (engine/company.py, `sample_theme`).
The page adds it once to its design themes, as a theme a slide or a presentation can wear; nothing of it shows by itself.
No sample named, or one with no name: an empty block. Standard library only.
"""
import base64

from .. import company

BLOCK = "sm-data"
NEEDS = ()


def data(artifact=False):
    t = company.sample_theme()
    if t is None:
        return {}
    out = {"name": t["name"], "colours": t["colours"]}
    f = t["logo"]
    if f is not None and f.suffix.lower() in (".png", ".svg", ".jpg", ".jpeg", ".webp"):
        mime = {".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp"}.get(f.suffix.lower(), "image/jpeg")
        out["logo"] = {"name": f.name, "src": "data:%s;base64,%s" % (mime, base64.b64encode(f.read_bytes()).decode("ascii"))}
    return {"theme": out}
