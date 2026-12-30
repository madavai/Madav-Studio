# Lays the lines the old checks would need into a copy of old-studio (never into the project), and writes the list of them.
import re, pathlib, sys
D = pathlib.Path(sys.argv[1]); MADE = {"sources.js": "sources-columns-changes-headings.js", "versions.js": "versions-rows-columns-two.js", "versdiff.js": "versdiff-two-states-sheet.js", "notice.js": "notice-counts-spike-record.js", "thennow.js": "thennow-years-months-may.js", "timeplay.js": "timeplay-months-frame-shows.js", "sortcard.js": "sortcard-order-begun-laid.js"}
out = []
def edit(f, fn):
    p = D / "tools" / f; old = p.read_text(encoding="utf-8"); new = fn(old)
    a, b = old.split("\n"), new.split("\n"); assert len(a) == len(b), f
    n = [i + 1 for i in range(len(a)) if a[i] != b[i]]
    if n: p.write_text(new, encoding="utf-8", newline="\n"); out.append((f, n))
    return n
def lists(t):
    L = t.split("\n")
    for i, l in enumerate(L):
        if l.strip().startswith("//") or ".forEach" not in l and "for (const f of [" not in l and not re.search(r"^\s*\[\"exact\.js\"", l): continue
        for o, m in MADE.items():
            l = re.sub(r"(?<=[\[ ,])\[\"%s\"\]" % re.escape(o), '["%s"], ["%s"]' % (m, o), l)
            l = re.sub(r"(?<![\w(])(?<!\(\")(?<=[,\[] )\"%s\"(?=[,\]])|(?<=\[)\"%s\"(?=, )" % (re.escape(o), re.escape(o)), '"%s", "%s"' % (m, o), l)
        L[i] = l
    return "\n".join(L)
def calls(t):
    for o, m in MADE.items(): t = re.sub(r"new Function\(read\(\"templates\", \"%s\"\)\)\(\)" % re.escape(o), 'new Function(read("templates", "%s") + read("templates", "%s"))()' % (m, o), t)
    return t
for p in sorted((D / "tools").glob("*.mjs")):
    t = p.read_text(encoding="utf-8")
    if re.search(r"[\"/](%s)\"" % "|".join(re.escape(x) for x in MADE), t): edit(p.name, lambda t: calls(lists(t)))
def rep(f, *pairs):
    def fn(t):
        for a, b in pairs: assert t.count(a) == 1, (f, a, t.count(a)); t = t.replace(a, b)
        return t
    return edit(f, fn)
P = '"..", "packages", "ground-counting", "src", '
rep("check-sources.mjs", ('vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "sources.js"), "utf8"), ctx);', '["sources-columns-changes-headings.js", "sources.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), ctx));'))
rep("check-versions.mjs", ('vm.runInContext(read("sources.js"), box);', 'vm.runInContext(read("sources-columns-changes-headings.js"), box); vm.runInContext(read("sources.js"), box);'), ('vm.runInContext(read("versions.js"), box); vm.runInContext(read("versdiff.js"), box);', 'vm.runInContext(read("versions-rows-columns-two.js"), box); vm.runInContext(read("versions.js"), box); vm.runInContext(read("versdiff-two-states-sheet.js"), box); vm.runInContext(read("versdiff.js"), box);'))
rep("check-beside.mjs", ('new Function("PORTAL", "document", SRC)(P, {});', 'new Function("PORTAL", "window", "document", read("views/lib/widgets-beside-figures-several-measures.js") + SRC)(P, { PORTAL: P }, {});'))
TS = lambda n: 'fs.readFileSync(path.join(ROOT, "..", "packages", "ground-counting", "src", "%s"), "utf8")' % n
for f, m, ts in (("check-notice.mjs", MADE["notice.js"], "notice-counts-spike-record.ts"), ("check-thennow.mjs", MADE["thennow.js"], "thennow-years-months-may.ts"), ("check-timeplay.mjs", MADE["timeplay.js"], "timeplay-months-frame-shows.ts")):
    made = 'fs.readFileSync(path.join(ROOT, "templates", "%s"), "utf8") + ' % m
    rep(f, ('"utf8") + SRC)(W, W);', '"utf8") + ' + made + 'SRC)(W, W);') if f == "check-notice.mjs" else ('new Function("window", "globalThis", SRC)(W, W);', 'new Function("window", "globalThis", ' + made + 'SRC)(W, W);'), ("pure = SRC.slice(", "pure = " + TS(ts) + " + SRC.slice("))
Q = 'read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts")'
edit("check-figures.mjs", lambda t: t.replace(r'/out\.avg = d\.avg\.slice\(\)/.test(read("templates", "sources.js"))', r'/out\.avg = d\.avg\.slice\(\)/.test(' + Q + ')').replace(r'/out\.filters = d\.filters\.slice\(\)/.test(read("templates", "sources.js"))', r'/out\.filters = d\.filters\.slice\(\)/.test(' + Q + ')'))
rep("check-sources.mjs", ('const src = fs.readFileSync(path.join(ROOT, "templates", "sources.js"), "utf8");', 'const src = ' + TS("sources-columns-changes-headings.ts") + ' + fs.readFileSync(path.join(ROOT, "templates", "sources.js"), "utf8");'))
print("\n".join("%s: line %s" % (f, ", ".join(map(str, n))) for f, n in out))
# names without their ending, and the one unit check that spells out the order of the scripts
n0 = len(out)
for p in sorted((D / "tools").glob("*.mjs")):
    t = p.read_text(encoding="utf-8")
    if re.search(r'^\[.*"sources"[\],].*\.js"', t, re.M): edit(p.name, lambda t: "\n".join(re.sub(r'(?<=[\[ ])"sources"(?=[\],])', '"sources-columns-changes-headings", "sources"', l) if re.match(r'^\s*\[.*"sources"[\],].*\.js"', l) else l for l in t.split("\n")))
p = D / "tests" / "test_versions.py"; t = p.read_text(encoding="utf-8"); a = r"/*@include versions.js*/\n/*@include versdiff-sentences-three-languages.js*/\n/*@include versdiff.js*/"; assert t.count(a) == 1
p.write_text(t.replace(a, r"/*@include versions-rows-columns-two.js*/\n/*@include versions.js*/\n/*@include versdiff-sentences-three-languages.js*/\n/*@include versdiff-two-states-sheet.js*/\n/*@include versdiff.js*/"), encoding="utf-8", newline="\n"); out.append(("tests/test_versions.py", [28]))
print("\n".join("%s: line %s" % (f, ", ".join(map(str, n))) for f, n in out[n0:]))
