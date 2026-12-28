"""What makes the portal installable as an app from its own web address (GitHub Pages): the app's manifest, a small
service worker so the installed app also opens without a network, and its icons, written beside site/index.html.

The app's name is in portal.config.json ("app"). Its icons are the three PNG files (icon-192.png, icon-512.png,
icon-180.png) in the folder the company's settings name ("icons"); they are copied as they are. With no folder named,
or a file missing from it, the build draws a plain icon itself: the brand's dark ground, a ring in the brand colour and
the product's short name (`drawn`, `png`), so an app of any company has an icon of its own and never another's. A browser offers "Install" only for a page
served over HTTPS: not for the file opened from disk, and not inside the Claude artifact, which does not carry these
links (they stand outside the <!--page--> markers in shell.html).
"""
import base64
import hashlib
import json
import struct
import zlib

from ..pages import write
from .. import company
from ..paths import ROOT, SITE

ICONS = (("icon-192.png", "192x192"), ("icon-512.png", "512x512"), ("icon-180.png", "180x180"))


def settings():
    try:
        app = json.loads(company.CONFIG.read_text(encoding="utf-8")).get("app") or {}
    except (OSError, ValueError):
        app = {}
    co = company.settings()                                       # with no name of its own, the app is named after the product
    out = {"name": co["productShort"], "short_name": co["productShort"], "description": co["product"]}
    out.update(app)
    return out


def _rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def drawn():
    """The plain icon as a drawing: the manifest takes it as it is, at any size."""
    co = company.settings()
    c, name = co["colours"], co["productShort"]
    word = name if len(name) <= 4 else "".join(w[0] for w in name.split())[:4] or name[:1]
    word = word.replace("&", "&amp;").replace("<", "&lt;")
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="%s"/>'
            '<circle cx="256" cy="256" r="150" fill="none" stroke="%s" stroke-width="22"/>'
            '<text x="256" y="256" text-anchor="middle" dominant-baseline="central" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="%d" fill="#FFFFFF">%s</text></svg>'
            % (c["deep"], c["brand"], 300 // max(2, len(word) + 1), word))


def png(size):
    """The plain icon as a PNG file, for the places that take nothing else (an iPhone's home screen, the browser's tab): the
    ground and the ring, without the name (no font is at hand in the build). Written byte by byte, uncompressed, so the file
    is the same on every computer."""
    c = company.settings()["colours"]
    deep, brand = _rgb(c["deep"]), _rgb(c["brand"])
    levels = 8                                                    # the ring's edge in eight steps between the two colours
    palette = b"".join(bytes(int(round(deep[i] + (brand[i] - deep[i]) * k / levels)) for i in range(3)) for k in range(levels + 1))
    mid, outer, inner, rows = size / 2.0, size * 0.315, size * 0.272, []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            d = ((x + 0.5 - mid) ** 2 + (y + 0.5 - mid) ** 2) ** 0.5
            cover = max(0.0, min(1.0, outer - d + 0.5)) * max(0.0, min(1.0, d - inner + 0.5))
            row.append(int(round(cover * levels)))
        rows.append(bytes(row))
    raw = b"".join(rows)
    stored = b"".join((b"\x01" if i + 65535 >= len(raw) else b"\x00") + struct.pack("<HH", len(raw[i:i + 65535]), 65535 - len(raw[i:i + 65535])) + raw[i:i + 65535]
                      for i in range(0, len(raw), 65535))
    data = b"\x78\x01" + stored + struct.pack(">I", zlib.adler32(raw) & 0xFFFFFFFF)

    def chunk(kind, body):
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body) & 0xFFFFFFFF)

    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 3, 0, 0, 0)) + chunk(b"PLTE", palette) + chunk(b"IDAT", data) + chunk(b"IEND", b"")


def run(page, scripts=()):
    app, deep = settings(), company.settings()["colours"]["deep"]
    icons, folder, plain = [], company.settings()["icons"], False
    for name, size in ICONS:
        src = (ROOT / folder / name) if folder else None
        if src is None or not src.is_file():                     # no icon of the company's own: the plain one
            plain = True
            if name != "icon-512.png":                           # the large one is the drawing itself, in the manifest
                (SITE / name).write_bytes(png(int(size.split("x")[0])))
            elif (SITE / name).exists():
                (SITE / name).unlink()
            continue
        (SITE / name).write_bytes(src.read_bytes())
        if name != "icon-180.png":                               # that one is for iPhone and iPad home screens
            # The icon is written into the manifest itself. The app is served behind a sign-in (Cloudflare Access), and a
            # browser fetches an app's icons without the reader's sign-in: as separate files they came back as the sign-in
            # page, and the installed app showed a letter instead of the emblem (the owner: "by default, the app icon
            # should be the [company's] icon"). Inside the manifest, which is fetched with the sign-in, they always arrive.
            inline = "data:image/png;base64," + base64.b64encode(src.read_bytes()).decode("ascii")
            icons.append({"src": inline, "sizes": size, "type": "image/png", "purpose": "any"})
            icons.append({"src": inline, "sizes": size, "type": "image/png", "purpose": "maskable"})
    if plain and not icons:
        inline = "data:image/svg+xml;base64," + base64.b64encode(drawn().encode("utf-8")).decode("ascii")
        icons = [{"src": inline, "sizes": "any", "type": "image/svg+xml", "purpose": p} for p in ("any", "maskable")]
    manifest = {"name": app["name"], "short_name": app["short_name"], "description": app["description"], "start_url": "./", "scope": "./",
                "display": "standalone", "background_color": deep, "theme_color": deep, "icons": icons}
    write(SITE / "manifest.webmanifest", json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    # the worker's cache is named after the page it serves: a new build is a new cache, and the old one is dropped
    version = hashlib.sha1(page.read_bytes()).hexdigest()[:12]
    # the page is asked for once, under one key ("./"), and the page's script files beside it (plan step PF6)
    files = ["./", "manifest.webmanifest"] + [n for n, _ in ICONS if (SITE / n).exists()] + ["js/" + n for n in scripts]
    write(SITE / "sw.js", WORKER.replace("@@VERSION@@", version).replace("@@FILES@@", json.dumps(files)))
    write(SITE / "_headers", headers())


# The page's headers at the web address (step SEC, the deep review's S10), read by the host from the file `_headers` beside
# the page (it serves the static files with them; the store and the assistant set their own). Enforced: no file is read as
# another kind than it says; no plug-in content; the page's base address and where a form may send stay this address; only
# this address and the origins the company's settings name for the assistant ("assistant": {"hosts"}) may hold the page in
# a frame; the address the reader came from is given to other sites as the origin alone. Enforced since 19 December 2026: scripts
# from this address, inline and from https only, with no eval (the owner tried the drive's sign-in and picker and the
# presentation download at the address with the console open: no policy line; ENFORCE_SCRIPTS turned on).
ENFORCE_SCRIPTS = True
SCRIPTS = "script-src 'self' 'unsafe-inline' https: blob:"


def headers():
    hosts = " ".join(company.settings()["assistant"]["hosts"])
    policy = "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'" + (" " + hosts if hosts else "")
    lines = ["/*", "  X-Content-Type-Options: nosniff", "  Referrer-Policy: strict-origin-when-cross-origin",
             "  Content-Security-Policy: " + policy + ("; " + SCRIPTS if ENFORCE_SCRIPTS else "")]
    if not ENFORCE_SCRIPTS:
        lines.append("  Content-Security-Policy-Report-Only: " + SCRIPTS)
    # the page's script files are named after their own text (plan step PF6): a name never changes what it holds, so the
    # browser keeps each for a year without asking again; "private": behind the sign-in, kept by the reader's browser alone
    lines += ["", "/js/*", "  Cache-Control: private, max-age=31536000, immutable"]
    return "\n".join(lines) + "\n"


WORKER = """// Written by the build (engine/build/app.py). Lets the installed app open without a network.
// The page comes from the network when there is one, so a new version shows at once; the kept copy is the fallback.
// What is never kept and never answered from the copy (plan step PF0): what the shared store and the assistant answer
// (/api/) and what the sign-in says (/cdn-cgi/): they are a signed-in person's own answers and go to the network alone.
// A kept answer is given only for the very question it answered; the page itself is the one fallback, of a page alone.
var CACHE = "portal-@@VERSION@@", FILES = @@FILES@@;
function own(url) { return /^\\/(api|cdn-cgi)(\\/|$)/.test(url.pathname); }
// At sign-out the whole copy goes (step SEC): the sign-in's own address for leaving passes through here first, and the next
// person on this computer finds nothing of the last one's, also with no network
function out(url) { return /^\\/cdn-cgi\\/access\\/logout(\\/|$)/.test(url.pathname); }
function clear() { return caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf("portal-") === 0; }).map(function (k) { return caches.delete(k); })); }); }
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
// The page's scripts are files named after their own text (js/<id>.<hash>.js, plan step PF6): such a name never holds anything
// else, so the kept copy is answered at once, with no network; only a file not kept yet is asked for (and kept)
function fixed(url) { return /\/js\/[\w-]+\.[0-9a-f]{10}\.js$/.test(url.pathname) && !url.search; }
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (url.origin === location.origin && out(url)) { e.waitUntil(clear()); return; }
  if (e.request.method !== "GET" || url.origin !== location.origin || own(url)) return;
  var page = e.request.mode === "navigate";
  function net() {
    return fetch(e.request).then(function (r) {
      if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(page ? "./" : e.request, copy); }); }
      return r;
    });
  }
  if (fixed(url)) { e.respondWith(caches.match(e.request).then(function (r) { return r || net(); })); return; }
  // the page is kept under one key, "./" (it was kept twice); a page without a network opens from it, whatever its question
  e.respondWith(net().catch(function () { return (page ? caches.match("./") : caches.match(e.request)).then(function (r) { return r || Response.error(); }); }));
});
"""
