#!/usr/bin/env python3
"""The one list of the owner's requirements, tests/points.json, looked through, added to and made into his page (step LS1; the rules it asks:
tools/pointsrule.py; how it is used: the skills capture-observation and merge-and-report).

    python3 tools/points-list.py --find "<words>"                      the points most like it, the likest first: always before a new one
    python3 tools/points-list.py --new D "<name>" --today "<how it is>" --good "<what good looks like>" [--says "<his words>"]
                                                                       a new point; a wish of his may stand without --good until its brief
    python3 tools/points-list.py --change D41 --says "<his words>" [--good "..."] [--today "..."] [--wanted "..."]
    python3 tools/points-list.py --round                               one list for him as a round closes: all that is done and waits for his word
    python3 tools/points-list.py --approve all | D41 D42 --says "<his words>"
    python3 tools/points-list.py --approve all --but D1,F96 --says "<his words>"      all but these, which go back with his words
    python3 tools/points-list.py --back D41 --says "<his words>"       what he sends back is open again
    python3 tools/points-list.py --write                               docs/points.md, his page, made anew (each of the four above does it too)
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import pointsrule as rule

PAGE = "docs/points.md"
# the parts of the page: its name, where a point of it stands, and what that means in one line
PARTS = [("Waiting", ("open", "next"), "Nobody builds it yet. Its turn is in the plan."),
         ("Being built", rule.BUILDING, "Somebody builds it, mends it, or tries it by hand."),
         ("Done", ("done",), "Somebody who did not build it tried it, and it works to its end. How to try it yourself stands beside it."),
         ("Approved", ("agreed",), "You tried it or read it, and said it is good."),
         ("Left out by you", ("out",), "You said it is not wanted. It stays here so that nobody proposes it again.")]
# a plain word beside a point that is not simply being built
BESIDE = {"link": "Part of it can be used already.", "back": "It came back from its check and is being mended.",
          "check": "It is being tried by hand.", "pass": "It passed its check and comes onto your link next."}
SMALL = set("a an and any are as at be by can could do does for from get give has have how i in into is it its like make me my need not of on one only or our "
            "out please same should show so some that the their them then there these they this to too up us want wants was way we what when "
            "where which will with would you your".split())
# what is for builders alone and never stands on his page: a pull request, a file, a branch or a session, the short name of a step
INSIDE = r"(?:(?<![\w&])#\d+|\b[\w.-]+/[\w./-]*\w\.[a-z]{2,5}\b|\b[\w-]+\.(?:py|js|mjs|json|md|css|html|sh)\b|\bsession_\w+|\bclaude/[\w-]+|\b(?:[A-Z]{2}\d{1,2}[a-z]?|S\d{2}(?:-\w+)?)\b(?!:))"


# ---- looking
def stems(text):
    return [stem(w) for w in re.findall(r"[^\W_]+", text.lower()) if w not in SMALL and (len(w) > 1 or w.isdigit())]


def stem(word):
    """What is left of a word without its ending: copy, copies and copying are one."""
    short = re.sub(r"(?:ing|ies|ied|ed|es|s)$", "", word) if len(word) > 4 else word
    return re.sub(r"(?:y|e|s)$", "", short) if len(short) > 3 else short


def alike(T, text, most=8):
    """The points most like some words: a rare word tells more than one that stands everywhere, one in the name more than one below it."""
    wanted = {stem(w): w for w in re.findall(r"[^\W_]+", text.lower()) if stems(w)}
    held = [(p, set(stems(p["what"])), set(stems(" ".join([p["what"], p.get("today", ""), p.get("wanted", ""), p.get("good", "")] + p.get("words", [])))))
            for p in T["points"]]
    in_all = {s: sum(s in b for p, a, b in held) for s in wanted}
    out = []
    for p, name, every in held:
        hit = [(s, w) for s, w in wanted.items() if s in every]
        if hit:
            weight = sum((2 if s in name else 1) / (1 + in_all[s]) ** 0.5 for s, w in hit)
            out.append((-weight * len(hit) ** 0.5, len(out), p, [w for s, w in hit]))
    return [(p, hit) for x, y, p, hit in sorted(out)[:most]]


def state_word(key):
    return next(name for name, keys, says in PARTS if key in keys)


# ---- his page
def plain(text):
    """A text of the list as it is read on the page: without the brackets and the sentences that are for builders alone. A text that would be
    left with nothing stands whole: never half a sentence."""
    whole = rule.flat(text)
    text = re.sub(r"\s*\((?:[^()]*?%s[^()]*)\)" % INSIDE, "", whole)
    kept = [s for s in re.split(r"(?<=[.!?])\s+(?=[\"“(A-Z0-9#])", text) if not re.search(INSIDE, s)]
    return signs(" ".join(kept) or whole)


def signs(text):
    """A text with no sign the page would take for its own. A name is never cut: it stands as it is on the list."""
    text = rule.flat(text).replace("`", "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return re.sub(r"([\\*_\[\]~|])", r"\\\1", text).replace("$", "<span>$</span>")


def short(text, most=170):
    """Its first sentences, as many as are short together; one long sentence ends at a word."""
    said = ""
    for s in re.split(r"(?<=[.!?])\s+", rule.flat(text)):
        if said and len(said) + len(s) > most:
            break
        said = (said + " " + s).strip()
    if len(said) > most * 1.6:
        said = re.sub(r"[\s,;:(]+\S*$", "", said[:int(most * 1.6)]) + " …"
    return said


def dot(text):
    return text if not text or text[-1] in ".!?…" else text + "."


def line(p, key, said, K):
    good = p.get("good") or p.get("wanted")
    if p["state"] == "there" and key == "done":
        tail = ["It worked before this round."]
    elif not good and key == "out":
        tail = []
    elif not good:
        tail = ["What good looks like is written before it is built."]
    else:
        tail = [dot(plain(short(good)))]
    if key in BESIDE:
        tail.append("*%s*" % BESIDE[key])
    if said.startswith(rule.SENT):
        tail.append("*You sent it back.*")
    if p["state"] == "there" and key == "next":
        tail.append("*Works in part: what is missing has numbers of its own.*")
    if key in ("done", "agreed") and K["try"].get(p["id"]):
        tail.append("<br>**Try it:** " + dot(plain(K["try"][p["id"]])))
    if key in ("agreed", "out") and p.get("word"):
        tail.append("<br>**Your word:** " + dot(plain(short(p["word"], 240))))
    return "- **%s · %s** %s" % (p["id"], dot(signs(p["what"])), " ".join(t for t in tail if t))


def anchor(title):
    return "#" + re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")


def page(T, K):
    """docs/points.md, whole."""
    at = rule.where(T, K)
    here = {name: [p for p in T["points"] if at[p["id"]][0] in keys] for name, keys, says in PARTS}
    done, live = len(here["Done"]) + len(here["Approved"]), len(T["points"]) - len(here["Left out by you"])
    out = ["# Where every point stands", "", "**%d of %d points are done%s.**" % (done, live, ", %d of them approved by you" % len(here["Approved"]) if here["Approved"] else ""),
           "This page is made by a script from the one list. Nobody types here.", ""]
    for name, keys, says in PARTS:
        out.append("- **[%s: %d](%s)** %s" % (name, len(here[name]), anchor(name), says))
    out += ["", "To speak of a point, say its number."]
    for name, keys, says in PARTS:
        areas = [(a, [p for p in here[name] if p["id"][0] == k]) for k, a in rule.AREA.items()]
        areas = [(a, some) for a, some in areas if some]
        folded = name == PARTS[-1][0]
        out += ["", "## " + name, ""]
        if not areas:
            out.append("Nothing yet." if name == "Approved" else "Nothing.")
            continue
        if folded:
            out += ["<details>", "<summary>%d point%s, press to see</summary>" % (len(here[name]), "" if len(here[name]) == 1 else "s")]
        else:
            out.append(" · ".join("[%s: %d](%s)" % (a, len(some), anchor("%s, %s" % (a, name.lower()))) for a, some in areas))
        for a, some in areas:
            out += ["", "### %s, %s" % (a, name.lower()), ""] + [line(p, at[p["id"]][0], at[p["id"]][1], K) for p in some]
        if folded:
            out += ["", "</details>"]
    return "\n".join(out) + "\n"


def write_page(root=ROOT):
    T, K = rule.both(root)
    rule.write(os.path.join(root, *PAGE.split("/")), page(T, K))


# ---- his approval, once a round
def round_list(T, K):
    some, out = rule.asked(T, K), []
    if not some:
        return "Nothing is done that waits for his word."
    out += ["Done since your last approval: %d points. Say \"all good\", or the numbers that are not, with what is wrong." % len(some)]
    for k, a in rule.AREA.items():
        mine = [p for p in some if p["id"][0] == k]
        if mine:
            out += ["", "%s (%d)" % (a, len(mine))]
            out += ["- %s %s How to try it: %s" % (p["id"], dot(rule.flat(p["what"])), dot(rule.flat(K["try"].get(p["id"])) or "it is written nowhere yet")) for p in mine]
    return "\n".join(out)


def main(args):
    ask = argparse.ArgumentParser(prog="points-list.py", description="The one list: " + rule.LIST)
    do = ask.add_mutually_exclusive_group(required=True)
    do.add_argument("--find", metavar="WORDS")
    do.add_argument("--new", nargs=2, metavar=("LETTER", "NAME"), help=", ".join("%s %s" % x for x in rule.AREA.items()))
    do.add_argument("--change", metavar="NUMBER")
    do.add_argument("--round", action="store_true")
    do.add_argument("--approve", nargs="+", metavar="NUMBER", help="or: all")
    ask.add_argument("--but", nargs="+", default=[], metavar="NUMBER", help="with --approve all: those that go back")
    do.add_argument("--back", metavar="NUMBER")
    do.add_argument("--write", action="store_true")
    for k in ("says", "today", "good", "wanted", "often", "by"):
        ask.add_argument("--" + k, default="")
    o = ask.parse_args(args)
    T, K = rule.both(ROOT)
    if o.find is not None:
        at = rule.where(T, K)
        found = alike(T, o.find)
        for p, hit in found:
            print("%s %s (%s; shares: %s)" % (p["id"], rule.flat(p["what"]), state_word(at[p["id"]][0]), ", ".join(hit)))
        if not found:
            print("No point shares a word with this. Look with other words too: the same thing may stand there under another name.")
        return
    if o.round:
        print(round_list(T, K))
        return
    if o.new:
        rule.ahead(T, o.new[0], ROOT)
        i = rule.put(T, o.new[0], o.new[1], o.today, good=o.good, said=o.says, wanted=o.wanted, often=o.often, by=o.by)
        said = "Point %s is new: %s" % (i, rule.point(T, i)["what"])
        if not o.good:
            said += "\nIt does not say yet what good looks like: that is written before it is built."
        said += "\n(It needs its place in docs/briefs/dive/plan.json.)"
    elif o.change:
        texts = {k: getattr(o, k) for k in ("today", "good", "wanted")}
        rule.change(T, K, o.change, o.says, **texts)
        said = "This is %s, %s. I changed it: his words%s." % (o.change, rule.point(T, o.change)["what"], "".join(", " + n for k, n in (("today", "how it is today"), ("wanted", "what is wanted"), ("good", "what good looks like")) if texts[k]))
    elif o.approve:
        ids = [p["id"] for p in rule.asked(T, K)] if o.approve == ["all"] else rule.span(" ".join(o.approve))
        but = list(dict.fromkeys(i for part in o.but for i in rule.span(part.replace(",", " "))))
        if but and o.approve != ["all"]:
            raise rule.Fault("--but goes with --approve all: name either those that are good or those that are not")
        ids = rule.answer(T, K, ids, but, o.says)
        said = "Approved by the owner: %s" % (" ".join(ids) or "none")
        if but:
            said += "\nOpen again, with his words: %s\n(Each needs its place in docs/briefs/dive/plan.json.)" % " ".join(but)
    elif o.back:
        rule.back(T, K, o.back, o.says)
        said = "%s is open again, with his words.\n(It needs its place in docs/briefs/dive/plan.json.)" % o.back
    else:
        said = "%s: %d points." % (PAGE, len(T["points"]))
    text = page(T, K)
    if not o.write:
        rule.keep(T, K, ROOT)
    rule.write(os.path.join(ROOT, *PAGE.split("/")), text)
    print(said)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except rule.Fault as e:
        sys.exit("Not written: %s." % e)
