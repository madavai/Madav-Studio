# The coordinator's three scripts (section 17), to be put into the scratchpad and used from there

They change nothing in the repository but `status.sh`, which delivers the coordinator's documents. Replace the folder `D`, `S` or
`/tmp/claude-0/s/916206496402/scratchpad` by your own scratchpad.

- **`whole2.py <commit> <name>`**: the whole check of a head in about 11 minutes: every test module and every `tools/check-*.mjs`, side by side in three
  worktrees of its own; the log `<name>-whole.log` ends in `exit N`. Run it in the background and let a second command wait for that line.
- **`blocks.sh <worktree> <page> <log> "<start of a header>" ...`**: walk blocks, each alone, one line a block. Only blocks named in
  `tools/walk-app.json` run on `site/index.html`.
- **`status.sh "<title>"`**: commits the documents, takes main in, opens and merges the pull request, takes main back; stops at a conflict or a marker.

## whole2.py
```python
#!/usr/bin/env python3
"""whole2.py <commit> <name>: every component check and the whole unit suite of a commit, side by side.
Three copies of the repository (w1 to w3, my own worktrees beside this script), each running one test module or one component check at a
time, so no two share a file; the longest first (times.json). Log: <name>-whole.log, ending in 'exit N'."""
import json, os, queue, re, subprocess, sys, threading, time
D = os.path.dirname(os.path.abspath(__file__)); REPO = "/home/user/DTCKit"; commit, name = sys.argv[1:3]
T = os.path.join(D, "times.json"); times = json.load(open(T)) if os.path.exists(T) else {}
def sh(c, cwd, t=1500):
    try: r = subprocess.run(c, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=t); return r.returncode, r.stdout
    except subprocess.TimeoutExpired as e: return 124, "timed out after %d s" % t
copies = [os.path.join(D, "w%d" % i) for i in (1, 2, 3)]
def ready(w):
    c, o = sh(["git", "checkout", "-q", "--detach", commit], w) if os.path.isdir(w) else sh(["git", "worktree", "add", "-q", "--detach", w, commit], REPO)
    if c: sys.exit("copy not ready: " + o)
for w in copies: ready(w)                                    # one after another: they share one .git
def build(w): sh([sys.executable, "-m", "engine", "build"], w); sh([sys.executable, "-m", "engine", "build", "--test"], w)
th = [threading.Thread(target=build, args=(w,)) for w in copies]; [t.start() for t in th]; [t.join() for t in th]
dirty = sh(["git", "status", "--short"], copies[0])[1].strip()
w = copies[0]; jobs = ["tests." + f[:-3] for f in os.listdir(w + "/tests") if re.match(r"test_.*\.py$", f)] + ["tools/" + f for f in os.listdir(w + "/tools") if re.match(r"check-.*\.mjs$", f)]
jobs.sort(key=lambda j: -times.get(j, 999 if j.startswith("tests.") else 5)); q = queue.Queue(); [q.put(j) for j in jobs]
log = open(os.path.join(D, name + "-whole.log"), "w"); lock = threading.Lock(); tot = {"n": 0, "skip": 0, "bad": [], "comp": 0}; t0 = time.time()
log.write("commit %s\nfresh build: %s\n" % (commit, "clean" if not dirty else "NOT CLEAN\n" + dirty)); log.flush()
def work(w):
    while True:
        try: j = q.get_nowait()
        except queue.Empty: return
        t = time.time(); unit = j.startswith("tests."); c, o = sh([sys.executable, "-m", "unittest", j] if unit else ["node", j], w); s = time.time() - t
        with lock:
            times[j] = round(s, 1); m = re.search(r"Ran (\d+) test", o)
            if unit: tot["n"] += int(m.group(1)) if m else 0; k = re.search(r"skipped=(\d+)", o); tot["skip"] += int(k.group(1)) if k else 0
            else: tot["comp"] += 1
            if c and not (unit and m and m.group(1) == "0"): tot["bad"].append(j); log.write("FAIL %s (%.0f s)\n%s\n" % (j, s, o[-3500:]))
            log.flush()
th = [threading.Thread(target=work, args=(w,)) for w in copies]; [t.start() for t in th]; [t.join() for t in th]
json.dump(times, open(T, "w"), indent=1, sort_keys=True)
log.write("Ran %d tests (%d skipped) and %d component checks in %.0f s; failed: %s\nexit %d\n" % (tot["n"], tot["skip"], tot["comp"], time.time() - t0, ", ".join(tot["bad"]) or "none", 1 if tot["bad"] else 0))
```

## blocks.sh
```bash
#!/bin/bash
# usage: blocks.sh <worktree> <page file> <log> "<start of a block's header after '// ---- '>" ...
# Runs each named walk block alone, one after another, and writes one line a block: name, exit, checks counted, the last line.
wt="$1"; page="$2"; log="$3"; shift 3
cd "$wt" || exit 2
for name in "$@"; do
  ln=$(grep -n -F -- "  // ---- $name" tools/check-served.js | head -1 | cut -d: -f1)
  if [ -z "$ln" ]; then echo "NOT FOUND: $name" >> "$log"; continue; fi
  first=$(sed -n "${ln}p" tools/check-served.js)
  nx=$(awk -v s="$ln" 'NR>s && /^  \/\/ ---- /{print NR; exit}' tools/check-served.js)
  next=$(sed -n "${nx}p" tools/check-served.js)
  out=$(node tools/check-block.js "$first" "$next" "$page" 2>&1)
  code=$?
  n=$(echo "$out" | grep -c -E '^\s*(ok|✓|PASS|pass)' )
  echo "[$code] $name :: lines=$(echo "$out" | wc -l) :: $(echo "$out" | tail -1 | cut -c1-1500)" >> "$log"
done
echo "DONE" >> "$log"
```

## status.sh
```bash
#!/bin/bash
# usage: status.sh "<title>"  : commits docs/, merges main, STOPS on any conflict or marker, opens the pull request, merges it, then takes main back in at once
set -e
cd /home/user/DTCKit; T="$1"
marks() { if grep -rlE '^(<<<<<<< |>>>>>>> )' docs/handoff.md docs/observations.md docs/history/handover-section-17-part11.md docs/briefs/*.md; then echo "MARKERS: stop"; exit 1; fi; }
marks; git add -A docs
git diff --cached --quiet || git commit -q -m "$T

Co-Authored-By: Claude <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01AxkzwXMnNBXCFzsqpGqsbz"
git fetch origin main -q
git merge --no-edit -q origin/main || { echo "CONFLICT: stop"; git status --short | grep -E '^(UU|AA)'; exit 1; }
marks; python3 -m unittest tests.test_rules 2>&1 | tail -1
git diff origin/main --stat -- . ':!docs' | tail -2
git push -q origin claude/s17-coordinator-11
N=$(gh api -X POST repos/dtckit/dtckit/pulls -f title="$T" -f head=claude/s17-coordinator-11 -f base=main -F draft=false -f body="Documents only: the status, the running log and what the title names.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01AxkzwXMnNBXCFzsqpGqsbz" --jq .number)
sleep 7
gh api -X PUT repos/dtckit/dtckit/pulls/$N/merge -f merge_method=squash -f sha=$(git rev-parse HEAD) -f commit_title="$T (#$N)" -f commit_message="Documents only." --jq '"\(.merged) \(.sha)"'
git fetch origin main -q; git merge --no-edit -q origin/main && marks && git push -q origin claude/s17-coordinator-11 && echo "level with main"
```
