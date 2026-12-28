"""Exact decimals (plan step PF9; the deep review's D6, docs/history/performance-deep-review.md part 4.2; the owner's choice Q2 of
section 17.1: "Exactly right"). Standard library only.

Every figure the build adds is a decimal kept to at most four places (amounts in whole cents, hours in whole tenths). Added as binary
numbers their sum depends on the order of adding in its last digits; here they are added as whole ten-thousandths, so every sum is the
exact decimal, the same in any order. The page's twin is templates/exact.js (PORTAL.exact): the same rule, the same figures.

  add(a, x)   a + x exactly, given back as the float nearest the exact decimal; where either is not a decimal of at most four places
              (it does not come back to itself as whole ten-thousandths), they are added as before, a + x
  total(xs)   the exact sum of figures, from 0
  whole(v)    v in whole units as the page writes it (half away from zero: Math.round of the size, the sign put back), an int
"""
import math
from decimal import Decimal, ROUND_HALF_UP

S = 10000
MAX = 9007199254740991


def units(x):
    """x as whole ten-thousandths, or None where it is not such a decimal."""
    if isinstance(x, bool) or not isinstance(x, (int, float)) or not math.isfinite(x):
        return None
    n = math.floor(x * S + 0.5)
    return n if abs(n) <= MAX and n / S == x else None


def add(a, x):
    a = a or 0
    na = 0 if a == 0 else units(a)
    nx = units(x)
    if na is not None and nx is not None and abs(na + nx) <= MAX:
        return (na + nx) / S
    return a + x


def total(xs):
    s = 0
    for x in xs:
        s = add(s, x)
    return s


def whole(v):
    """Whole units as the page writes a figure (templates/views/lib/kpihost.js `grouped`: Math.round of its size): an exact half goes
    away from zero, whatever the order of adding made of it before (plan step PF9)."""
    n = int(Decimal(abs(v)).to_integral_value(rounding=ROUND_HALF_UP))
    return -n if v < 0 else n
