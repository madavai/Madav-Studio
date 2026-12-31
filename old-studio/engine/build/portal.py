"""Builder: the whole portal as one page.

templates/shell.html lists the parts (styles, data blocks, view scripts) with /*@include path*/ markers.
This puts the parts in, fills each data block from data/, and writes site/index.html. The same input always
gives the same file.
"""
import re
from html import escape

from ..pages import with_block, write
from .. import company, doors, parts, scripts as onelist, theme
from ..paths import DATA, SITE, TEMPLATES
from . import split, shrink, slice as playing, sample, gallery, assist, icons, yours, roles, app, fonts, lean, frontpage, worldmap, borders

PAGE = SITE / "index.html"
# the example every browser gets once (step NV1, tools/make-example.py): a workspace document beside the page at the web address,
# fetched by the shell's part `example.js`; never inside the page, the artifact's one file, a snapshot or another company's build
EXAMPLE = SITE.parent / "sample" / "brenvo" / "example.json.gz"
SECTIONS = (frontpage, roles, gallery, assist, icons, yours, sample, worldmap, borders)


RULES_MARK, RULED = "/*@rules*/", ("exact.js", "exact.for-ground-counting.js", "ingest-file-plain-values.js", "ingest.js", "formula.js", "morefns.js", "fillfns.js", "cells.js", "cells-table-rules.js", "cells-app-alone.js")


def rules():
    """PORTAL.RULES, what a kept source remembers of the rules its formulas were worked out by (step DW1, decision 10123): the first ten letters of what the files hold that say
    what a formula answers. A mend of any of them is another mark, so nobody has to remember to say so, and a source kept under another one is worked out anew as it is opened.
    A file is read without its door (engine/doors.py): a door is no rule, and a new one works nothing out anew."""
    import hashlib
    text = "\n".join(doors.cut((TEMPLATES / name).read_text(encoding="utf-8").replace("\r\n", "\n"))[1] for name in RULED if (TEMPLATES / name).exists())
    return 'RULES: "%s", ' % hashlib.sha256(text.encode("utf-8")).hexdigest()[:10]


def compose():
    """shell.html with every /*@include ...*/ marker replaced by that file's text."""
    onelist.hold()                     # the one list of scripts and every list made from it agree, or nothing is built (engine/scripts.py)
    doors.hold()                       # every file of a joined script that has a door says there what it offers and uses (engine/doors.py)
    tokens = theme.css()               # the theme's values as tokens (engine/theme.py): no stylesheet writes a value of its own

    def include(m):
        text = parts.read(m.group(1)).strip()       # a file, or a script kept in parts joined by the one rule (engine/parts.py)
        # every stylesheet starts with the company's colours as tokens (engine/company.py): no rule names a colour of its own
        text = text.replace(company.CSS_MARK, company.css(), 1)
        if m.group(1).endswith(".css"):
            text = text.replace(theme.CSS_MARK, tokens, 1).replace(theme.FACES_MARK, theme.faces(), 1)
        # the page carries its code without the notes written for whoever maintains it (engine/build/lean.py)
        # (a part of values, the register and the Help's manual, is written without its indentation: the same values), and shrunk
        # by fixed rules, never scrambled (engine/build/shrink.py, step PF10): every downloaded file carries it as the page has it
        return shrink.js(lean.js(text)) if m.group(1).endswith(".js") else lean.css(text) if m.group(1).endswith(".css") else lean.data(text) if m.group(1).endswith(".json") else text
    html = re.sub(r"/\*@include ([\w./-]+)\*/", include, (TEMPLATES / "shell.html").read_text(encoding="utf-8"))
    # the fonts the page carries, at the top of the shell's stylesheet: the tool's own and the theme's
    html = html.replace(fonts.MARK, "\n".join(x for x in (fonts.css(), theme.fonts()) if x), 1)
    # the company's names and colours for the scripts (PORTAL.company), and its words in the page's head
    s = company.settings()
    html = html.replace(playing.MARK, playing.ids(), 1)       # the scripts of the page a downloaded dashboard file carries (engine/build/slice.py)
    html = html.replace(company.JS_MARK, company.js(), 1).replace(company.FOOT_MARK, company.js_foot(), 1).replace(theme.JS_MARK, theme.js(), 1).replace(RULES_MARK, rules(), 1)
    return html.replace("@@title@@", escape(s["title"])).replace("@@app@@", escape(app.settings()["short_name"])).replace("@@deep@@", s["colours"]["deep"])


def render(artifact=False):
    """The page with its data. A company whose settings list no page at all ("pages": [], the app's own since step NV1) carries
    no company's data: it is built as an empty start (`bare`), so nothing of data/ (the test company's, step NV1) reaches it."""
    if company.settings()["pages"] == []:
        return bare(artifact)
    return _render(artifact)


def _render(artifact=False):
    html = compose()
    for s in SECTIONS:
        missing = [n for n in s.NEEDS if not (DATA / n).exists()]
        if missing:                       # no data for this block yet: it stays empty and the page says so
            print("  %s: empty (%s missing)" % (s.BLOCK, ", ".join("data/" + n for n in missing)))
            continue
        html = with_block(html, s.BLOCK, s.data(artifact))
    return html


def other(config, out, empty=False):
    """The same portal for another company: `config` is a settings file like portal.config.json, `out` the folder the page
    is written to (the page alone: no manifest, worker or icons). The data stays; names, colours and logo change.
    `npm run check:start` builds the main company's own settings this way, with no data and with a list of pages."""
    from pathlib import Path
    from unittest import mock
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    with mock.patch.object(company, "CONFIG", Path(config).resolve()):
        if empty:
            write(out / "index.html", bare())
        else:
            write(out / "index.html", render())
    print("Built %s (%d KB) for %s" % (out / "index.html", (out / "index.html").stat().st_size // 1024, config))


# The test company (step NV1; the owner, 20 December 2026: "Only Brenvo stays. No other company data stays", the built-in sections
# "Off the app, kept for testing", the made-up company "Keep as test data only"): the app's own settings list no page, so the
# app people open has no built-in section and carries no company's figures; the checks build the same app with every page, the
# made-up company's data (data/, written by tools/make-sample.py) and its words, into a folder of their own never served or published.
TEST_SAMPLE = "sample/made-up/sample.config.json"


def test_settings():
    """While it lasts, the company's settings are the test company's: portal.config.json with every page (its "pages" left out) and
    the made-up company's words and design theme (TEST_SAMPLE). A context manager; it yields the settings file."""
    import contextlib
    import json
    import tempfile
    from pathlib import Path
    from unittest import mock
    from ..paths import CONFIG

    @contextlib.contextmanager
    def held():
        cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
        cfg.setdefault("company", {}).pop("pages", None)
        cfg["sample"] = TEST_SAMPLE
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "test.config.json"
            write(f, json.dumps(cfg, ensure_ascii=False, indent=2) + "\n")
            with mock.patch.object(company, "CONFIG", f):
                yield f
    return held()


def test_company(out=".test"):
    """The app as the checks walk it: the test company's settings (`test_settings`), built from data/ (the made-up company's,
    written by tools/make-sample.py) into `out`/index.html, one file."""
    with test_settings() as f:
        other(str(f), out)


def bare(artifact=False):
    """The portal as a company with no data of its own gets it: every data file taken as missing, but the land's outlines
    (data/worldmap.json), which are nobody's data. The pages kept by hand open in their empty forms."""
    import shutil
    import tempfile
    from unittest import mock
    global DATA
    kept = DATA
    with tempfile.TemporaryDirectory() as d:
        from pathlib import Path
        for f in ("worldmap.json", "borders.json"):
            if (kept / f).exists():
                shutil.copy(str(kept / f), d)
        DATA = Path(d)
        mods = [m for m in SECTIONS if hasattr(m, "DATA")]
        olds = [m.DATA for m in mods]
        for m in mods:
            m.DATA = DATA
        was = company.SAMPLE
        company.SAMPLE = False                                     # no data: no sample content, so none of its words and no theme of its own
        try:
            return _render(artifact)
        finally:
            company.SAMPLE = was
            DATA = kept
            for m, o in zip(mods, olds):
                m.DATA = o


def elsewhere(config, data, roles_file, site):
    """One company's whole served site (step SC-co, engine/host.py): the page and its script files, the manifest, the worker,
    the icons, roles.json and assistant.json, written into `site`, from that company's settings file (`config`), its own data
    folder (`data`; None: no data, every hand-kept page in its empty form) and its own roles file (`roles_file`; None: no list).
    Nothing of this repository's data/ or roles.json is read; the land's outlines (worldmap.json) are nobody's data and are
    taken from here when the company's folder has none. site/ is not touched."""
    import json
    import shutil
    import tempfile
    from pathlib import Path
    from unittest import mock
    global DATA
    site = Path(site)
    site.mkdir(parents=True, exist_ok=True)
    kept = DATA
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        if data is not None:
            for f in sorted(Path(data).glob("*.json")):
                shutil.copy(str(f), str(d / f.name))
        for f in ("worldmap.json", "borders.json"):
            if not (d / f).exists() and (kept / f).exists():
                shutil.copy(str(kept / f), str(d))
        mods = [m for m in SECTIONS if hasattr(m, "DATA")]
        olds = [m.DATA for m in mods]
        none = d / "roles.none.json"                              # no file: no list (everyone an editor until the company's own is set)
        was = company.SAMPLE
        DATA = d
        for m in mods:
            m.DATA = d
        if data is None:
            company.SAMPLE = False                                # no data: no sample content, as `bare`
        try:
            with mock.patch.object(company, "CONFIG", Path(config).resolve()), \
                    mock.patch.object(roles, "FILE", Path(roles_file).resolve() if roles_file else none), \
                    mock.patch.object(app, "SITE", site):
                scripts = split.run(render(), site)
                app.run(site / "index.html", scripts)
                # what the company's store reads beside its page, as `run` writes it: with its directory groups (step SC-sign) the
                # groups as SHA-256 with their roles and the token's claim (step T172: without it the store refused every save)
                write(site / "roles.json", json.dumps(roles.served(), ensure_ascii=False, sort_keys=True) + "\n")
                write(site / "assistant.json", json.dumps(assist.spec(), ensure_ascii=False, indent=1) + "\n")
                assist.connector(site)
        finally:
            company.SAMPLE = was
            DATA = kept
            for m, o in zip(mods, olds):
                m.DATA = o
    return scripts


def example(site):
    """The example beside the page, as tools/make-example.py wrote it (its compressed bytes, as they are), and its version; none when it is not there."""
    out = site / "example" / "brenvo.json.gz"
    for gone in (site / "example" / "brenvo.json",):              # the uncompressed form of before
        if gone.exists():
            gone.unlink()
    # beside it its version (observation 436): the first characters of the file's SHA-256, asked by every browser each time the app
    # opens, so a newer example reaches a browser that holds an older one
    ver = site / "example" / "brenvo.v"
    if EXAMPLE.is_file():
        import hashlib
        out.parent.mkdir(exist_ok=True)
        out.write_bytes(EXAMPLE.read_bytes())
        write(ver, hashlib.sha256(EXAMPLE.read_bytes()).hexdigest()[:16] + "\n")
    else:
        for f in (out, ver):
            if f.exists():
                f.unlink()


def run():
    SITE.mkdir(exist_ok=True)
    # at the web address the page's scripts are files of their own beside it (plan step PF6, engine/build/split.py): a repeat
    # visit reads them, compiled, from the browser's store; the artifact, a snapshot and every download stay the one file
    scripts = split.run(render(), SITE)
    app.run(PAGE, scripts)                                         # the manifest, worker and icons that make the served page installable
    # who may change things, as the page itself holds it (SHA-256 of each address, never an address): the shared store's
    # function reads it beside the page to decide who may save the company's settings (functions/api/store.js, `editor`)
    import json
    # with the company's directory groups (step SC-sign) the groups as SHA-256 with their roles and the token's claim, not the page's block
    write(SITE / "roles.json", json.dumps(roles.served(), ensure_ascii=False, sort_keys=True) + "\n")
    # what the assistant is told and its tools, beside the page for the function at the web address (functions/api/assist.js)
    write(SITE / "assistant.json", json.dumps(assist.spec(), ensure_ascii=False, indent=1) + "\n")
    assist.connector(SITE)
    example(SITE)
    print("Built site/%s (%d KB)" % (PAGE.name, PAGE.stat().st_size // 1024))
