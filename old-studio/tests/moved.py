"""What has left the shell (step 51 of the move): a check that says what the shell must not hold reads it with what was cut out of it. `left()`: the made script the pieces of the shell stand in, and each
file of a part it is made from, as the bridge names them in it, so a piece that joins it later is read here by itself; `shell()`: the shell's own files and that."""
import re
from engine import parts


def left():
    made = parts.read("shell-keeping-rules.js")
    files = re.findall(r"^  // (packages/\S+\.ts)$", made, re.M)
    if not files:
        raise AssertionError("shell-keeping-rules.js no longer names the files it is made from: what has left the shell is not read")
    return made + "".join(parts.read("../../" + f) for f in files)


def shell():
    return parts.read("shell.js") + left()
