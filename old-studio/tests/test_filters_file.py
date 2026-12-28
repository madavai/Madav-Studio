"""A filter pressed in a downloaded page says what it says in the app (step VF1, the points F616, F324 and F423).

tools/filters-file.js puts every kind of filter a tile can have of its own on tiles of every sort, presses the same filters in the app
and in the page it writes, and compares every tile's figures, names and words after each press. The unit suite runs a part of each (`--short`, under
two minutes); the whole of it is run by hand, without a word after its name."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class FiltersFile(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_tile_of_the_downloaded_page_follows_the_filters_as_the_app_does(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "filters-file.js"), "--short"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("each says the same", run.stdout)


if __name__ == "__main__":
    unittest.main()
