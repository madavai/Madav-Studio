"""The front page names no section, page or company, and the build names no section (step CL8: the builder of a company's sections,
engine/build/sections.py, left with the built-in pages): the block `sx-data` carries a person's own folders, written by the page."""
import re
import unittest

from engine import pages, parts
from engine.build import portal
from engine.paths import TEMPLATES
from tests.test_oldnames import WORDS


class Sections(unittest.TestCase):
    def test_the_front_page_names_no_section_page_or_company(self):
        code = (TEMPLATES / "views" / "home.js").read_text(encoding="utf-8")
        code = re.sub(r"//[^\n]*", "", code)
        for words in tuple(WORDS) + ("Americas", "Know your organization", "Who are we", "Ops KPIs (", "Applications we support", "Benchmarking"):
            self.assertNotIn(words, code, "views/home.js names %r" % words)

    def test_the_block_is_in_the_page_and_in_every_file_of_pages(self):
        html = portal.render()
        self.assertEqual(pages.read_block(html, "sx-data"), {}, "the build names no section (step CL8): the block carries a person's own folders, written by the page")
        shell = parts.read("shell.js")
        self.assertIn('var keep = { "fp-data": 1, "sl-data": 1, "sx-data": 1, "wm-data": 1 };', shell, "a downloaded page or presentation of chosen pages keeps the sections' names (one keep since step CS1) and the map's land (step FX6)")


if __name__ == "__main__":
    unittest.main()
