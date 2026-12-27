"""The email report: the same figures always give the same email, a secret is only ever named, and nothing is sent unasked."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from engine import report

FRONT = {"source": {"currency": "EUR"},
         "chargeback": {"months": ["2026-01", "2026-02"], "monthly": [1000000, 1250000], "total": 2250000, "byCoe": [["Data CoE", 900000]]},
         "people": {"headcount": [[10, 5], [12, 6]], "byPlace": [["Bangalore, India", 9]]},
         "projects": {"count": 7, "top": [["Tulip", 450000]]}}


class Server:
    sent = []

    def __init__(self, host, port, timeout=None):
        self.where, self.steps = (host, port), []

    def starttls(self, context=None):
        self.steps.append("tls")

    def login(self, user, password):
        self.steps.append("login:%s:%s" % (user, password))

    def send_message(self, msg):
        Server.sent.append((self, msg))

    def quit(self):
        self.steps.append("quit")


class Money(unittest.TestCase):
    def test_amounts_are_in_the_datas_currency_else_the_companys(self):
        say, figs = report.sentences(dict(FRONT, source={"currency": "USD"}))
        self.assertTrue(any("$" in x for x in say + [f[0] for f in figs]) and not any("\u20ac" in x for x in say), say)
        with mock.patch.object(report.company, "settings", lambda: {"currency": "GBP"}):
            say, figs = report.sentences(dict(FRONT, source={}))
        self.assertTrue(any("\u00a3" in x for x in say), say)


def cfg(**more):
    d = {"enabled": True, "to": ["a@example.com", "b@example.com"], "from": "Ops <ops@example.com>", "subject": "Figures in short",
         "link": "https://dtckit.pages.dev", "host": "smtp.example.com", "port": 587, "user": "MAIL_USER", "password": "MAIL_PASSWORD"}
    d.update(more)
    return d


class ReportTest(unittest.TestCase):
    def setUp(self):
        Server.sent = []

    def test_sentences_are_fixed_patterns_filled_from_the_figures(self):
        from engine.build import portal
        with portal.test_settings():                                  # the test company's words (step NV1): its CoE
            self._sentences()

    def _sentences(self):
        say, figs = report.sentences(FRONT)
        self.assertEqual(say, [
            "From January 2026 to February 2026, €2.25M was charged back.",
            "February 2026 stands at €1.25M, 25% above January 2026.",
            "Data CoE is the largest CoE, with 40% of the amount.",
            "18 people charged in February 2026: 12 internal and 6 external, most of them in Bangalore, India.",
            "7 projects were charged; the largest, Tulip, takes 20% of the amount."])
        self.assertEqual(figs[0], ("€2.25M", "charged in 2 months"))
        self.assertEqual(report.sentences(FRONT), report.sentences(json.loads(json.dumps(FRONT))))
        self.assertEqual(report.sentences({}), ([], []))

    def test_the_email_holds_the_sentences_as_text_and_as_html(self):
        mail = report.compose(FRONT, cfg())
        self.assertEqual(mail["subject"], "Figures in short · February 2026")
        for s in report.sentences(FRONT)[0]:
            self.assertIn(s, mail["text"])
        self.assertIn("https://dtckit.pages.dev", mail["html"])
        self.assertNotIn("<script", mail["html"])
        self.assertIsNone(report.compose({}, cfg()))

    def test_with_no_subject_it_is_named_after_the_product(self):
        from engine import company
        mail = report.compose(FRONT, cfg(subject=""))
        self.assertEqual(mail["subject"], company.settings()["productShort"] + " in short · February 2026")

    def test_it_is_sent_once_signed_in_over_a_closed_line(self):
        n = report.send(report.compose(FRONT, cfg()), cfg(), env={"MAIL_USER": "u", "MAIL_PASSWORD": "p"}, smtp=Server)
        self.assertEqual(n, 2)
        server, msg = Server.sent[0]
        self.assertEqual(server.steps, ["tls", "login:u:p", "quit"])
        self.assertEqual(msg["To"], "a@example.com, b@example.com")
        self.assertNotIn("MAIL_PASSWORD", msg.as_string())

    def test_a_missing_secret_or_address_is_said_and_nothing_is_sent(self):
        mail = report.compose(FRONT, cfg())
        with self.assertRaises(report.Refused) as e:
            report.send(mail, cfg(), env={"MAIL_USER": "u"}, smtp=Server)
        self.assertIn("MAIL_PASSWORD", str(e.exception))
        with self.assertRaises(report.Refused):
            report.send(mail, cfg(to=[]), env={}, smtp=Server)
        self.assertEqual(Server.sent, [])

    def test_a_secret_written_into_the_file_is_refused(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "report.json"
            p.write_text(json.dumps({"to": ["a@example.com"], "smtp": {"host": "h", "user": "MAIL_USER", "password": "hunter2!"}}), encoding="utf-8")
            with self.assertRaises(report.Refused) as e:
                report.settings(p)
            self.assertIn("NAME of a secret", str(e.exception))
            self.assertNotIn("hunter2", str(e.exception))
            p.write_text(json.dumps({"to": ["not an address"]}), encoding="utf-8")
            with self.assertRaises(report.Refused):
                report.settings(p)
            self.assertEqual(report.settings(Path(d) / "none.json"), {"enabled": False})

    def test_the_repository_sends_nothing_until_the_owner_switches_it_on(self):
        if report.settings().get("enabled"):
            self.skipTest("the owner has switched the report on")
        said = []
        self.assertEqual(report.run(["--send"], env={}, smtp=Server, out=said.append), 0)
        self.assertEqual(Server.sent, [])
        self.assertTrue(report.settings()["enabled"] is False and any("No report sent" in s for s in said))


if __name__ == "__main__":
    unittest.main()
