"""A person's own words are never translated (step LN1, points F321, F505, F624, F641, F678).

tools/check-ownwords.mjs gives the columns, slides, steps, looks and controllers of a browser made-up names, tells the page's word list a false
translation of each and opens nine places with their menus, in French and Spanish: no name is changed. In a browser, about a minute."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class OwnWords(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_no_place_translates_a_name(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-ownwords.mjs"), "--both"], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=ROOT, timeout=300)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])


if __name__ == "__main__":
    unittest.main()
