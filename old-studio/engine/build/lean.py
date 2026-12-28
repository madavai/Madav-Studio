"""The page's code without its notes.

The scripts and stylesheets in templates/ are written to be read: they carry the reasons for every rule. The built page
does not carry them (the owner: a file taken from the portal must not explain how the product is made): comments,
indentation and empty lines are taken out, and nothing else is changed. Same input, same output, standard library only.
"""

import json


def data(text):
    """A part of values (a .json file handed to a script): the same values with no indentation and no line breaks, nothing else changed."""
    return json.dumps(json.loads(text), ensure_ascii=False, separators=(",", ":"))


# a "/" after one of these starts a regular expression; after anything else it divides
_BEFORE_REGEX = set("([{,;:=!&|?+-*%<>~^}")
_WORDS_BEFORE_REGEX = {"return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "yield", "await"}


# kept in the built page: what stands between them is left out of a downloaded file (portalHtml in templates/shell.js)
KEEP = ("/*app<*/", "/*>app*/")


def js(text):
    out, i, n = [], 0, len(text)
    last = ""            # the last thing written that is not space: a character, or a whole word
    depth = []           # inside `${ ... }` of a template: the count of open braces of each

    def word_before():
        j = len(out) - 1
        while j >= 0 and out[j].isspace():
            j -= 1
        k = j
        while k >= 0 and (out[k].isalnum() or out[k] in "_$"):
            k -= 1
        return "".join(out[k + 1:j + 1])

    def string(q):
        nonlocal i
        start = i
        i += 1
        while i < n and text[i] != q:
            i += 2 if text[i] == "\\" else 1
        i += 1
        out.append(text[start:i])

    def template():
        nonlocal i
        start = i
        i += 1
        while i < n:
            c = text[i]
            if c == "\\":
                i += 2
            elif c == "`":
                i += 1
                out.append(text[start:i])
                return False
            elif c == "$" and i + 1 < n and text[i + 1] == "{":
                i += 2
                out.append(text[start:i])
                return True
            else:
                i += 1
        out.append(text[start:i])
        return False

    while i < n:
        c = text[i]
        two = text[i:i + 2]
        if two == "//":
            while i < n and text[i] != "\n":
                i += 1
            continue
        if two == "/*":
            end = text.find("*/", i + 2)
            end = n if end < 0 else end + 2
            if text[i:end] in KEEP:                  # a mark the page itself reads when it writes a file
                out.append(text[i:end])
                i = end
                continue
            out.append("\n" if "\n" in text[i:end] else " ")
            i = end
            continue
        if c in "\"'":
            string(c)
            last = c
            continue
        if c == "`":
            if template():
                depth.append(0)
            last = "`" if not depth else "{"
            continue
        if depth and c == "{":
            depth[-1] += 1
        elif depth and c == "}":
            if depth[-1] == 0:                       # the end of `${ ... }`: the template goes on
                depth.pop()
                i -= 0
                # read on as template text from here
                start = i
                i += 1
                again = False
                while i < n:
                    ch = text[i]
                    if ch == "\\":
                        i += 2
                    elif ch == "`":
                        i += 1
                        break
                    elif ch == "$" and i + 1 < n and text[i + 1] == "{":
                        i += 2
                        again = True
                        break
                    else:
                        i += 1
                out.append(text[start:i])
                if again:
                    depth.append(0)
                last = "{" if again else "`"
                continue
            depth[-1] -= 1
        if c == "/":
            w = word_before()
            if last == "" or (w in _WORDS_BEFORE_REGEX) or (not w and last in _BEFORE_REGEX):
                start = i
                i += 1
                cls = False
                while i < n and text[i] != "\n":
                    ch = text[i]
                    if ch == "\\":
                        i += 2
                        continue
                    if ch == "[":
                        cls = True
                    elif ch == "]":
                        cls = False
                    elif ch == "/" and not cls:
                        i += 1
                        break
                    i += 1
                while i < n and text[i].isalpha():
                    i += 1
                out.append(text[start:i])
                last = "/"
                continue
        out.append(c)
        if not c.isspace():
            last = c
        i += 1
    lines = [ln.strip() for ln in "".join(out).split("\n")]
    return "\n".join(ln for ln in lines if ln)


def css(text):
    out, i, n = [], 0, len(text)
    while i < n:
        c = text[i]
        if text[i:i + 2] == "/*" and text[i:i + 3] != "/*@":      # "/*@...*/" is a place the build fills in
            end = text.find("*/", i + 2)
            i = n if end < 0 else end + 2
            continue
        if c in "\"'":
            start = i
            i += 1
            while i < n and text[i] != c:
                i += 2 if text[i] == "\\" else 1
            i += 1
            out.append(text[start:i])
            continue
        out.append(c)
        i += 1
    lines = [ln.strip() for ln in "".join(out).split("\n")]
    return "\n".join(ln for ln in lines if ln)
