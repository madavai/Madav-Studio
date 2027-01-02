"""Step PT1 (the owner's observation 304): a dashboard's page tools as icons, the eye list on the top bar after Download, the file line
deleted from the code ("Your file: … Kept in this browser only." on a file's dashboard, a built-in dashboard and Operations KPIs' tabs)."""
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class PageTools(unittest.TestCase):
    def test_the_file_line_is_gone(self):
        for p in (("templates", "views", "sheet.js"), ("..", "packages", "ground-counting", "src", "sheet-joined-source.ts"), ("templates", "views", "lib", "sheet-joined-source.js"), ("templates", "views", "home.js")):
            src = read(*p)
            self.assertNotIn("Kept in this browser only.", src, p)
            self.assertNotIn('"Your file: "', src, p)
        words = read("templates", "shell", "languages.js")
        self.assertNotIn("Your file: (.+)\\. Kept in this browser only", words)
        self.assertNotIn("Drawn from (.+?)( and what it is linked with)?\\. Kept", words)

    def test_the_tools_are_icon_buttons_named_on_hover(self):
        sheet = read("templates", "views", "sheet.js") + read("..", "packages", "ground-counting", "src", "sheet-joined-source.ts") + read("templates", "views", "lib", "sheet-joined-source.js")
        self.assertIn('el("button", "btn sh-tool ico")', sheet)
        self.assertIn('b.setAttribute("aria-label", text)', sheet)
        self.assertIn('"sheet-remove", "Remove this page"', sheet)
        # Upload, Folder and Drive of a file's own dashboard stand on its data source's page, once (step DA3c2 of the data build; the
        # owner, 20 December 2026: "Data Factory only"): icon buttons named on hover there, deleted from the dashboard's code
        data = read("templates", "views", "data.js")
        self.assertIn('cls: "btn sh-tool ico", type: "button", id: idn, title: text, "aria-label": text', data)
        for words in ('"ds-newer", "Upload"', '"ds-watch", "Folder"', '"ds-drive", "Drive"'):
            self.assertIn(words, data)
        for gone in ("sheet-newer", "sheet-watch", "sheet-drive"):
            self.assertNotIn(gone, sheet)
        # Edit the figures too (step DA3c3): the page's own grid in its edit mode, never the chart's window; a dashboard chart's own entry leads here (step DA4h)
        # (step DA4c1: the tool reads Edit the data, a button of an icon and its words; step DH2: the word Edit and a pencil; step ER1: the pencil alone)
        self.assertIn('"ds-figures", "Edit the data", "pencil"', data)
        self.assertIn('mode: edit ? "edit" : "read", id: "ds-fig-grid"', data)      # (step TE2d: the one sheet, read and typed in alike)
        self.assertNotIn("sheet-figures", sheet)
        self.assertNotIn("openFigures", data)
        self.assertIn('else if (k === "factory") figsLead(it.from);', read("templates", "views", "lib", "widgets", "heads.js"))      # step DA4h: a dashboard chart's entry leads here, the sheet open
        css = read("templates", "styles", "portal.css")
        self.assertIn(".btn.sh-tool.ico{width:var(--ctl-h);height:var(--ctl-h)", css)
        self.assertIn(".xp-titlerow:has(>.xp-top){flex-wrap:nowrap;align-items:flex-start}", css)      # the title and the tools side by side; the tools themselves go on a second line (step FX21, observation 488)
        self.assertIn(".xp-titlerow>.xp-top{display:flex;flex:1 1 0;flex-wrap:wrap;", css)

    def test_one_eye_icon_after_download(self):
        self.assertIn('"save", "eyes", "views"', read("templates", "barplan.js"))
        self.assertNotIn('id: "docs-arrange"', read("templates", "views", "home.js"))


if __name__ == "__main__":
    unittest.main()
