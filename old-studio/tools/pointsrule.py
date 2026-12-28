"""The one list of the owner's requirements as values (step LS1, decisions 10060 to 10066): where a point stands, and the one way a point is
put on the list, changed, approved or opened again.

The list is tests/points.json. docs/briefs/dive/track.json says beside it where a point stands that is not simply open. Who asks here: the
command and the owner's page (tools/points-list.py), his tracker (docs/briefs/dive/track.py) and through it the plan (plan.py), the
coordinator's scripts (docs/briefs/dive/scripts/), the start of a worker (.claude/hooks/handover_lock.py) and the guard
(tests/test_points.py). So none of them works it out by itself, and they cannot say different things. Python 3.8, standard library."""
import datetime
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIST, TRACK = "tests/points.json", "docs/briefs/dive/track.json"
AREA = {"D": "Data sources", "B": "Dashboards", "P": "Presentations", "C": "Charts", "V": "Pivot table", "F": "Found by hand checks", "W": "How the work is done"}
FINISHED = ("done", "agreed", "out")      # where nothing is left to build
BUILDING = ("build", "check", "pass", "back", "link")      # somebody builds it, mends it or presses it
SENT = "Sent back by the owner, "
BEFORE = "It worked before this round: pressed by hand on 23 or 24 December"
MONTHS = "January February March April May June July August September October November December".split()
DAY = re.compile(r"(\d{1,2}) (%s) (\d{4})" % "|".join(MONTHS))


class Fault(ValueError):
    """What is asked cannot be done, said in words."""


# a sentence that sends the reader elsewhere says nothing of what good looks like
ELSEWHERE = re.compile(r"\bas it should\b|\bby (?:the|its) report\b", re.I)


def says_good(p):
    """Whether a point says itself what good looks like."""
    return any(re.search(r"\w", s) and not ELSEWHERE.search(s) for s in re.split(r"(?<=[.!?;])\s+", p.get("good") or ""))


# ---- the two files, in the one form every open pull request knows them in
def read(at):
    with open(at, encoding="utf-8") as f:
        try:
            return json.load(f)
        except ValueError as e:
            raise Fault("%s cannot be read (%s): was a join left with its marks" % (at, e))


def both(root=ROOT):
    return read(os.path.join(root, *LIST.split("/"))), read(os.path.join(root, *TRACK.split("/")))


def list_text(T):
    return json.dumps(T, ensure_ascii=False, indent=1) + "\n"


def track_text(K):
    one = lambda v: json.dumps(v, ensure_ascii=False)
    out = []
    for k, v in K.items():
        if isinstance(v, dict):
            v = "{\n" + ",\n".join("  %s: %s" % (one(a), one(x)) for a, x in v.items()) + "\n }"
        elif isinstance(v, list):
            v = "[\n" + ",\n".join("  " + one(x) for x in v) + "\n ]"
        else:
            v = one(v)
        out.append(" %s: %s" % (one(k), v))
    return "{\n" + ",\n".join(out) + "\n}\n"


def write(at, text):
    with open(at, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def keep(T, K, root=ROOT):
    write(os.path.join(root, *LIST.split("/")), list_text(T))
    write(os.path.join(root, *TRACK.split("/")), track_text(K))


# ---- where a point stands
def span(text):
    """The numbers of a line: "D3 F86-F88" -> D3 F86 F87 F88."""
    out = []
    for part in text.split():
        m = re.match(r"([A-Z])(\d+)-[A-Z]?(\d+)$", part)
        out += ["%s%d" % (m.group(1), n) for n in range(int(m.group(2)), int(m.group(3)) + 1)] if m else [part]
    return out


def where(T, K):
    """{number: (where it stands, the words beside it)}, for every point: open, next, build, check, pass, back, link (part of it can be used
    already), done, agreed (the owner's own word) or out (taken off by him)."""
    at, part, out = {}, dict(K["part"]), {}
    for key, groups in K["where"].items():
        for ids, said in groups.items():
            for i in span(ids):
                if i in at:
                    raise Fault(i + " stands twice in track.json")
                at[i] = (key, said)
    for p in T["points"]:
        i = p["id"]
        key, said = at.pop(i, ("build" if p["state"] == "work" else "open", ""))
        if key == "done" and i[0] != "F":      # a fault is done when the one who found it pressed it again; every other point by its state on the list
            raise Fault(i + " is done by its state on the list alone")
        if p["state"] in FINISHED:
            key = p["state"]
        elif p["state"] == "there" and i in part:      # it stands and works in part: what is missing are faults with numbers of their own
            key, said = "next", "Works in part; what is missing is " + part.pop(i)
        elif p["state"] == "there":      # one word for one thing: what worked before is Done too (the owner, 24 December 2026)
            key, said = "done", BEFORE
        out[i] = (key, said)
    if at or part:
        raise Fault("not on the list, or in another state: " + " ".join(list(at) + sorted(part)))
    return out


def asked(T, K):
    """The points the owner has not said a word on yet: done, and not what worked before the round."""
    at = where(T, K)
    return [p for p in T["points"] if at[p["id"]][0] == "done" and p["state"] != "there"]


def can_be_done(p):
    """Whether the list holds what a finished point needs: a press and its ends, or for how the work is done the unit checks that hold it."""
    return bool(says_good(p) and (p.get("check") if p["id"][0] == "W" else p.get("press") and p.get("ends")))


def named(text, T):
    """The numbers of points some words name, each once, in their order."""
    letters = "".join(sorted(T["last"]))
    return list(dict.fromkeys(re.findall(r"(?<![A-Za-z0-9])[%s]\d{1,4}(?![A-Za-z0-9])" % letters, text)))


# ---- his words, and the way in
def today():
    d = datetime.datetime.utcnow() if not hasattr(datetime, "UTC") else datetime.datetime.now(datetime.UTC)
    return "%d %s %d" % (d.day, MONTHS[d.month - 1], d.year)


def point(T, i):
    p = next((p for p in T["points"] if p["id"] == i), None)
    if not p:
        raise Fault("%s is not on the list" % i)
    return p


def flat(text):
    return re.sub(r"\s+", " ", text or "").strip()


def same(text):
    return re.sub(r"\W+", " ", text.lower()).strip()


def add_words(p, said, day):
    """His words onto the point, the newest last; none is taken out."""
    if not flat(said):
        raise Fault("his words are missing: what he said, as he said it")
    p.setdefault("words", []).append("%s: %s" % (day, flat(said)))


def old_word(p):
    """The word he approved it or took it off with stays among his words when the point is open again."""
    word = p.pop("word", "")
    if word:
        m = DAY.search(word)
        said = re.sub(r"\s*\(the owner,[^)]*\)\s*$", "", word)
        p.setdefault("words", []).insert(0, "%s: %s" % (m.group(0), said)) if m else add_words(p, said, today())
        p["words"].sort(key=when)


def when(entry):
    m = DAY.match(entry)
    return (int(m.group(3)), MONTHS.index(m.group(2)), int(m.group(1))) if m else (0, 0, 0)


def put(T, letter, what, today_is, good="", said="", day=None, **more):
    """A new point on the list, with the next free number of its letter: its number."""
    what = flat(what)
    if letter not in T["last"]:
        raise Fault("no list has the letter %s: %s" % (letter, ", ".join("%s %s" % x for x in AREA.items())))
    twin = next((p for p in T["points"] if same(p["what"]) == same(what)), None) if what else None
    if twin:
        raise Fault("this is %s already: %s" % (twin["id"], twin["what"]))
    lacks = [n for n, v in (("its name", what), ("how it is today (--today)", flat(today_is)),
                            ("what good looks like (--good), or his own words for a wish (--says)", says_good({"good": good}) if flat(good) else flat(said))) if not v]
    if lacks:
        raise Fault("a new point needs " + "; ".join(lacks))
    n = T["last"][letter] + 1
    p = dict(id="%s%d" % (letter, n), what=what, often=more.get("often", ""), today=flat(today_is), wanted=flat(more.get("wanted") or good or said),
             step=0, by=more.get("by", ""), state=more.get("state", "open"))
    if more.get("held"):
        p["held"] = more["held"]
    if flat(good):
        p["good"] = flat(good)
    if said:
        add_words(p, said, day or today())
    last = max(k for k, x in enumerate(T["points"]) if x["id"][0] == letter)
    T["points"].insert(last + 1, p)
    T["last"][letter] = n
    return p["id"]


def change(T, K, i, said, day=None, **texts):
    """What he now wants of a point that is not finished: his words, and the texts that change with them."""
    p, key = point(T, i), where(T, K)[i][0]
    if key in ("done", "agreed"):
        raise Fault("%s is done: what he wants now is a new point (--new), and what does not work is opened again (--back)" % i)
    if key == "out":      # he took it off and asks for it again
        old_word(p)
        p["state"] = "open"
    add_words(p, said, day or today())
    if flat(texts.get("good")) and not says_good(texts):
        raise Fault("what good looks like is said on the point itself, never \"as it should be\" or \"by the report\"")
    for k, v in texts.items():
        if flat(v):
            p[k] = flat(v)


def leave(K, ids):
    """Takes points out of where the tracker says they stand."""
    for groups in K["where"].values():
        for k in list(groups):
            left = [i for i in span(k) if i not in ids]
            if len(left) < len(span(k)):
                said = groups.pop(k)
                if left:
                    groups[" ".join(left)] = said


def approve(T, K, ids, said, day=None):
    """The owner approves points that are done: his words and the day."""
    if not flat(said):
        raise Fault("approved is his word alone: write what he said")
    done = {p["id"] for p in asked(T, K)}
    wrong = [i for i in ids if i not in done]
    if wrong or not ids:
        raise Fault("not done, not on the list, or not asked of him: " + (" ".join(wrong) or "nothing is named"))
    for i in ids:
        point(T, i).update(state="agreed", word='"%s" (the owner, %s)' % (flat(said), day or today()))


def back(T, K, i, said, day=None):
    """The owner sends a finished point back: it is open again, with his words."""
    p = point(T, i)
    if where(T, K)[i][0] not in ("done", "agreed"):
        raise Fault("%s is not done, so it cannot be sent back: change it (--change)" % i)
    old_word(p)
    add_words(p, said, day or today())
    p["state"] = "open"
    leave(K, [i])
    K["where"]["next"] = {i: SENT + (day or today()), **K["where"].get("next", {})}
    K["try"].pop(i, None)      # how to try it is written anew when it is finished again
    # the suite presses the points the step last finished closed: one that is open again is none of them, and one always stands there
    held = [q["id"] for q in T["points"] if q["state"] in FINISHED and (q.get("press") or q.get("check"))]
    T["latest"] = [x for x in T["latest"] if x != i]
    if held and not set(held) & set(T["latest"]):
        T["latest"].append(held[-1])


def answer(T, K, ids, but, said, day=None):
    """His answer to the one list in one step: these are good, those go back; his words stand on all of them."""
    free = {p["id"] for p in asked(T, K)}
    wrong = [i for i in but if i not in free]
    if wrong:
        raise Fault("not done, not on the list, or not asked of him: " + " ".join(wrong))
    good = [i for i in ids if i not in but]
    if good or not but:
        approve(T, K, good, said, day)
    for i in but:
        back(T, K, i, said, day)
    return good


def ahead(T, letter, root=ROOT):
    """Refuses a new number while main's list has gone further than this copy's: two sessions would give one number twice. Where main
    cannot be asked, the copy's own list counts (the guard finds a number that stands twice)."""
    import subprocess
    env = dict(os.environ, GIT_TERMINAL_PROMPT="0")
    try:
        git = lambda *a: subprocess.run(["git"] + list(a), cwd=str(root), env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                                        stderr=subprocess.DEVNULL, timeout=15, check=True).stdout.decode("utf-8")
        git("fetch", "--quiet", "--no-tags", "origin", "+refs/heads/main:refs/remotes/origin/main")
        last = json.loads(git("show", "refs/remotes/origin/main:" + LIST))["last"].get(letter, 0)
    except (OSError, subprocess.SubprocessError, ValueError, KeyError):
        return
    if last > T["last"].get(letter, 0):
        raise Fault("main's list ends at %s%d already and this copy's at %s%d: take main in first" % (letter, last, letter, T["last"].get(letter, 0)))
