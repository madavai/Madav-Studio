"""The one review link for the Brenvo example: main's built portal with the example's backup loaded on first open.

Usage (from the repository root):
  git fetch origin main && git show origin/main:site/index.html > <scratch>/main.html
  python3 sample/brenvo/build/review-link.py <scratch>/main.html <out>/index.html <version> [<backup.json>]

<version> is a short tag (e.g. v9); raise it on every publish. With the split app (index.html and js/...), give the site folder's
index.html: its files are copied beside the page and listed in files.json, to publish with it, so a browser that loaded an older copy loads the new one.
Then publish <out>/index.html as the one review artifact (the same file path every time keeps its link).

Packing only, nothing of the example changes: the backup (sample/brenvo/showcase/workspace-backup.json, written by the
app's Settings > Back up) is gzipped and put in the page; to fit a page's 16 MB, a dataset identical to an earlier one is
stored once ("@same:") and rows are stored by columns ("@cols"). The loader undoes both before Settings' own restore
(PORTAL.workspace.write), so the browser holds exactly the backup.
"""
import base64, gzip, hashlib, json, sys
from pathlib import Path

LOADER = r"""<script>
(function(){
  var FLAG="@@FLAG@@";
  try{ var pg=[]; try{ pg=JSON.parse(localStorage.getItem("portal.pages")||"[]").map(function(x){return x&&x.title;}); }catch(e){}
    if(localStorage.getItem(FLAG) && pg.indexOf("Executive overview")>=0 && pg.indexOf("How to")>=0 && pg.indexOf("How to, part 2")<0) return;
    if(sessionStorage.getItem(FLAG)) return; sessionStorage.setItem(FLAG,"1"); }catch(e){ return; }
  var B="@@B@@";
  function go(){
    var tries=0;
    (function wait(){
      if(!(window.PORTAL&&PORTAL.workspace&&PORTAL.ingest)){ if(++tries<200) return setTimeout(wait,50); return; }
      var cover=document.createElement("div");
      cover.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(250,250,248,.96);font:16px system-ui,sans-serif;color:#222";
      cover.textContent="Loading the Brenvo example…"; document.body.appendChild(cover);
      var s=atob(B), u=new Uint8Array(s.length); for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
      new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text()
        .then(function(t){ var w=JSON.parse(t), ds=w.datasets||{}; Object.keys(ds).forEach(function(n){ var x=ds[n]&&ds[n].data; if(!x) return; var r=x.rows; if(r&&r["@cols"]){ var c=r["@cols"], m=c.length?c[0].length:0, o=new Array(m); for(var i=0;i<m;i++){ var row=new Array(c.length); for(var q=0;q<c.length;q++) row[q]=c[q][i]; o[i]=row; } x.rows=o; } }); Object.keys(ds).forEach(function(n){ var x=ds[n]&&ds[n].data; if(!x) return; ["rows","dims"].forEach(function(f){ var v=x[f]; if(typeof v==="string"&&v.indexOf("@same:")===0) x[f]=ds[v.slice(6)].data[f]; }); }); return PORTAL.workspace.write(w); })
        .then(function(){ try{localStorage.setItem(FLAG,"1");}catch(e){} location.reload(); },
              function(e){ cover.textContent="The Brenvo example could not be loaded in this browser ("+(e&&e.message||e)+")."; });
    })();
  }
  if(document.readyState==="complete") go(); else window.addEventListener("load",go);
})();
</script>"""

def main(main_html, out, version, backup=None):
    root = Path(__file__).resolve().parents[1]
    d = json.loads(Path(backup or root / "showcase" / "workspace-backup.json").read_text(encoding="utf-8"))      # a part's backup, for a preview of work in progress
    seen = {}
    for n, v in d.get("datasets", {}).items():
        x = (v or {}).get("data") or {}
        for f in ("rows", "dims"):
            if f in x:
                h = hashlib.sha1(json.dumps(x[f]).encode()).hexdigest()
                if (f, h) in seen:
                    x[f] = "@same:" + seen[(f, h)]
                else:
                    seen[(f, h)] = n
        r = x.get("rows")
        if isinstance(r, list) and r and all(isinstance(row, list) and len(row) == len(r[0]) for row in r):
            x["rows"] = {"@cols": [list(c) for c in zip(*r)]}
    b = base64.b64encode(gzip.compress(json.dumps(d, separators=(",", ":")).encode(), 9)).decode()
    base = Path(main_html).read_text(encoding="utf-8")
    p = base.rfind("</body>")
    page = base[:p] + LOADER.replace("@@B@@", b).replace("@@FLAG@@", "brenvo-review-" + version) + base[p:]
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    Path(out).write_text(page, encoding="utf-8", newline="\n")
    # the app split into index.html and js/... (main of 19 December 2026): its files beside the page, published with it (the
    # Artifact tool's files, root the page's folder); the page's own snapshots and the chargeback detail are not needed
    src = Path(main_html).parent
    extra = []
    if (src / "js").is_dir():
        import shutil
        for f in sorted(src.rglob("*")):
            rel = f.relative_to(src)
            if f.is_dir() or rel.parts[0] in ("snapshots",) or f.name in ("index.html", "chargeback-detail.html", "_headers", "sw.js"):
                continue
            to = Path(out).parent / rel; to.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(f, to); extra.append(str(rel))
        (Path(out).parent / "files.json").write_text(json.dumps(extra, indent=1), encoding="utf-8")
        print("%d files beside the page (files.json), %.2f MiB in all" % (len(extra), sum((Path(out).parent / e).stat().st_size for e in extra) / 2 ** 20))
    mib = len(page.encode()) / 2 ** 20
    print("%s: %.2f MiB, %d dashboards%s" % (out, mib, len(d.get("pages", [])), "  (over the 16 MB limit)" if mib > 16 else ""))

if __name__ == "__main__":
    if len(sys.argv) not in (4, 5):
        sys.exit(__doc__)
    main(*sys.argv[1:])
