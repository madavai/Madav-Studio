"""What a chart says, in the language chosen (step HF11, points F580 and F587).

tools/check-says.mjs reads every form of a chart, every chart that cannot be drawn yet, a slide, the show and the sentences the editing
screen says with a name in them, in French and Spanish: no word left in English, a typed name as it was typed. In a browser, about
half a minute."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Says(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_chart_speaks_the_language_chosen(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-says.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=ROOT, timeout=300)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])


if __name__ == "__main__":
    unittest.main()
