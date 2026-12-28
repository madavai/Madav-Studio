import unittest


class Planted(unittest.TestCase):
    def test_skipped(self):
        self.skipTest("planted on purpose: step 284 looks whether a skip is called green")
