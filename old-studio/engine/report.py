"""The portal's figures as an email, sent on a schedule (the owner chose "scheduled email report").

    python3 -m engine report            prints the report as it would be sent, and sends nothing
    python3 -m engine report --send     sends it to the addresses in report.json

report.json (kept by hand) says who gets it and through which mail server:
    { "enabled": true,
      "to": ["a@example.com"],  "from": "Ops <ops@example.com>",  "subject": "In short",
      "link": "https://dtckit.pages.dev",
      "smtp": { "host": "smtp.example.com", "port": 587, "user": "MAIL_USER", "password": "MAIL_PASSWORD" } }

"user" and "password" are the NAMES of two secrets of this repository (GitHub: Settings > Secrets and variables > Actions),
never the values: a value in their place is refused, and nothing secret is printed. The job .github/workflows/
email-report.yml hands the secrets over. With "enabled" false, no address or no mail server, the command says so and
sends nothing.

No model is involved. The sentences are fixed patterns (those of the Executive summary page, which left the code with step CL8), filled from the chargeback's totals (`front`), so the same
figures always give the same email. It holds totals only, never a line of detail, and a link to the app behind its sign-in.
"""
import json
import os
import re
import smtplib
import ssl
from email.message import EmailMessage
from html import escape

from . import company
from .paths import ROOT

FILE = ROOT / "report.json"
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
NAME = re.compile(r"^[A-Z][A-Z0-9_]{1,63}$")
ADDRESS = re.compile(r"^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$")


class Refused(Exception):
    pass


def _round(x):
    """Half up, as JavaScript's Math.round does."""
    import math
    return int(math.floor(x + 0.5))


def mon_year(m):
    return "%s %s" % (MONTHS[int(m[5:7]) - 1], m[:4])


def count(n):
    return "{:,}".format(int(n or 0))


def pct(a, b):
    return _round(a / b * 100) if b else 0


def sentences(front):
    """The sentences of "In short" on the Executive summary page, and the figures of its first tiles."""
    cb, pp, pr = front.get("chargeback"), front.get("people"), front.get("projects")
    say, figs = [], []
    if not cb or not cb.get("months"):
        return say, figs
    cur = company.sign(company.money_of(front.get("source")))  # the data's own currency, else the company's: PORTAL.sign in the page

    def money(v):
        a = abs(v)
        if a >= 1e6:
            return cur + ("%.1f" if a >= 1e7 else "%.2f") % (v / 1e6) + "M"
        if a >= 1e3:
            return cur + str(_round(v / 1e3)) + "k"
        return cur + str(_round(v))

    months, monthly, total = cb["months"], cb["monthly"], cb.get("total") or 0
    n, last, v_last = len(months), months[-1], monthly[-1]
    v_prev = monthly[-2] if n > 1 else None
    ch = _round((v_last / v_prev - 1) * 100) if v_prev else None
    coe = (cb.get("byCoe") or [None])[0]
    say.append("From %s to %s, %s was charged back." % (mon_year(months[0]), mon_year(last), money(total)) if n > 1
               else "In %s, %s was charged back." % (mon_year(last), money(total)))
    figs.append((money(total), "charged in %d months" % n if n > 1 else "charged in " + mon_year(last)))
    figs.append((money(v_last), mon_year(last)))
    if ch is not None:
        how = "level with" if ch == 0 else "%d%% %s" % (abs(ch), "above" if ch > 0 else "below")
        say.append("%s stands at %s, %s %s." % (mon_year(last), money(v_last), how, mon_year(months[-2])))
    if coe and total > 0:
        say.append(coe[0] + company.words(" is the largest {coe}, with ") + "%d%% of the amount." % pct(coe[1], total))
    if pp and pp.get("headcount"):
        hc = pp["headcount"][-1] or [0, 0]
        place = (pp.get("byPlace") or [None])[0]
        say.append("%s people charged in %s: %s internal and %s external%s." % (
            count(hc[0] + hc[1]), mon_year(last), count(hc[0]), count(hc[1]), ", most of them in " + place[0] if place else ""))
        figs.append((count(hc[0] + hc[1]), "people charging in " + mon_year(last)))
    if pr and pr.get("count"):
        top = (pr.get("top") or [None])[0]
        figs.append((count(pr["count"]), "projects charged"))
        if top and total > 0:
            say.append("%s projects were charged; the largest, %s, takes %d%% of the amount." % (count(pr["count"]), top[0], pct(top[1], total)))
    return say, figs


def settings(path=None):
    """report.json, checked. Raises Refused with a message that says what is wrong."""
    path = path or FILE
    if not path.exists():
        return {"enabled": False}
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except ValueError as e:
        raise Refused("report.json cannot be read: %s" % e)
    if not isinstance(raw, dict):
        raise Refused("report.json must be an object")
    to = raw.get("to") or []
    if isinstance(to, str):
        to = [to]
    if not isinstance(to, list) or any(not isinstance(a, str) or not ADDRESS.match(a.strip()) for a in to):
        raise Refused('report.json: "to" must be a list of email addresses')
    smtp = raw.get("smtp") or {}
    if not isinstance(smtp, dict):
        raise Refused('report.json: "smtp" must be an object')
    for key in ("user", "password"):
        if smtp.get(key) and not NAME.match(str(smtp[key])):
            raise Refused('report.json: "smtp.%s" must be the NAME of a secret (capital letters, digits, _), never the secret itself' % key)
    link = str(raw.get("link") or "")
    if link and not link.startswith("https://"):
        raise Refused('report.json: "link" must be an https address')
    return {"enabled": bool(raw.get("enabled")), "to": [a.strip() for a in to], "from": str(raw.get("from") or "").strip(),
            "subject": str(raw.get("subject") or company.settings()["productShort"] + " in short").strip(), "link": link,
            "host": str(smtp.get("host") or "").strip(), "port": int(smtp.get("port") or 587),
            "user": str(smtp.get("user") or ""), "password": str(smtp.get("password") or "")}


def compose(front, cfg):
    """The email: a subject, a plain text and the same as HTML. None when there is no data to report."""
    say, figs = sentences(front)
    if not say:
        return None
    last = mon_year(front["chargeback"]["months"][-1])
    co = company.settings()
    col = co["colours"]
    subject = "%s · %s" % (cfg.get("subject") or co["productShort"] + " in short", last)
    link = cfg.get("link") or ""
    text = [co["product"] + ", in short", ""] + ["- " + s for s in say] + [""]
    text += ["%s  %s" % (v, name) for v, name in figs]
    if link:
        text += ["", "The whole portal: " + link]
    text += ["", "Sent by the %s portal's own job from its latest data. Figures only; nothing is written by a person or a model." % co["productShort"]]
    cells = "".join(
        '<td style="padding:14px 18px;border:1px solid #DDE5E1;border-radius:14px;background:#FFFFFF">'
        '<div style="font-size:26px;line-height:1.1;color:' + col["strong"] + '">%s</div><div style="font-size:12.5px;color:#4A6B60;padding-top:4px">%s</div></td>'
        % (escape(v), escape(name)) for v, name in figs)
    html = (
        '<div style="font-family:Poppins,\'Segoe UI\',Arial,sans-serif;color:' + col["deep"] + ';background:#F4F7F5;padding:24px">'
        '<div style="max-width:720px;margin:0 auto">'
        '<div style="background:' + col["deep"] + ';border-radius:14px;padding:18px 22px;color:#FFFFFF;font-size:20px">' + escape(co["product"]).replace("%", "%%") +
        '<span style="color:' + col["brand"] + '"> · %s</span></div>'
        '<table role="presentation" cellspacing="10" cellpadding="0" style="width:100%%;border-collapse:separate;margin:8px -10px"><tr>%s</tr></table>'
        '<div style="background:#FFFFFF;border:1px solid #DDE5E1;border-radius:14px;padding:16px 22px">'
        '<div style="font-size:16px;font-weight:600;padding-bottom:6px">In short</div>%s</div>%s'
        '<div style="font-size:12px;color:#4A6B60;padding:14px 4px 0">Sent by the ' + escape(co["productShort"]).replace("%", "%%") + ' portal\'s own job from its latest data. Figures only.</div>'
        '</div></div>'
    ) % (escape(last), cells,
         "".join('<div style="font-size:14px;line-height:1.5;padding:3px 0">%s</div>' % escape(s) for s in say),
         ('<div style="padding:16px 0 0"><a href="%s" style="display:inline-block;background:' + col["strong"] + ';color:#FFFFFF;text-decoration:none;'
          'border-radius:999px;padding:10px 20px;font-size:14px">Open the portal</a></div>') % escape(link, quote=True) if link else "")
    return {"subject": subject, "text": "\n".join(text), "html": html}


def _secrets(env=None):
    """The environment alone: the job names each secret on the step that sends, never all of them together (step SEC, S7)."""
    return dict(os.environ if env is None else env)


def send(mail, cfg, env=None, smtp=None):
    """Hand the email to the mail server. `smtp` stands in for smtplib.SMTP in the tests."""
    for key, what in (("to", "an address to send to"), ("from", 'a "from" address'), ("host", "a mail server (smtp.host)")):
        if not cfg.get(key):
            raise Refused("report.json names no %s" % what)
    env = _secrets(env)
    user = env.get(cfg["user"], "") if cfg.get("user") else ""
    password = env.get(cfg["password"], "") if cfg.get("password") else ""
    if cfg.get("user") and not user:
        raise Refused("the secret %s is not set (GitHub: Settings > Secrets and variables > Actions)" % cfg["user"])
    if cfg.get("password") and not password:
        raise Refused("the secret %s is not set (GitHub: Settings > Secrets and variables > Actions)" % cfg["password"])
    msg = EmailMessage()
    msg["Subject"], msg["From"], msg["To"] = mail["subject"], cfg["from"], ", ".join(cfg["to"])
    msg.set_content(mail["text"])
    msg.add_alternative(mail["html"], subtype="html")
    try:
        if smtp is None and cfg["port"] == 465:
            server = smtplib.SMTP_SSL(cfg["host"], cfg["port"], timeout=30, context=ssl.create_default_context())
        else:
            server = (smtp or smtplib.SMTP)(cfg["host"], cfg["port"], timeout=30)
            server.starttls(context=ssl.create_default_context())      # never a password over an open line
        if user:
            server.login(user, password)
        server.send_message(msg)
        server.quit()
    except (OSError, smtplib.SMTPException) as e:
        raise Refused("the mail server did not take the report: %s" % type(e).__name__)
    return len(cfg["to"])


def front():
    """The figures the report says in short, from data/chargeback.json (until step CL8 the front page's builder worked them
    out for its own tiles too): totals only, nobody who charged time is named."""
    from . import exact
    from .paths import DATA
    f = DATA / "chargeback.json"
    if not f.exists():
        return {"source": {"kind": "none"}}
    cb = json.loads(f.read_text(encoding="utf-8"))
    dims, months = cb["dims"], cb["months"]
    col = {name: i for i, name in enumerate(cb["cols"])}

    def total(by):
        out = {}
        for r in cb["rows"]:
            k = by(r); out[k] = exact.add(out.get(k, 0), r[col["amount"]])
        return sorted(out.items(), key=lambda x: -x[1])

    monthly = dict(total(lambda r: r[col["month"]]))
    return {
        "source": cb["source"],
        "chargeback": {
            "months": months,
            "monthly": [exact.whole(monthly.get(m, 0)) for m in months],
            "total": exact.whole(exact.total(monthly.values())),
            "byType": [[k, exact.whole(v)] for k, v in total(lambda r: dims["type"][r[col["type"]]])],
            "byCoe": [[k, exact.whole(v)] for k, v in total(lambda r: dims["coe"][r[col["coe"]]])],
            "byFunction": [[k, exact.whole(v)] for k, v in total(lambda r: dims["fn"][r[col["fn"]]])],
            "costCenters": len(cb["costCenters"]),
            "vendors": len(cb["vendors"]),
        },
        "projects": {"count": len(dims["project"]), "top": [[k, exact.whole(v)] for k, v in total(lambda r: dims["project"][r[col["project"]]])[:10]]},
        "people": {"months": months, "headcount": [cb["headcount"][m] for m in months], "total": cb["peopleTotal"], "byPlace": cb["peopleByPlace"]},
    }


def run(argv=(), env=None, smtp=None, out=print):
    try:
        cfg = settings()
        mail = compose(front(), cfg)
        if mail is None:
            out("No report: there is no chargeback data to report on.")
            return 0
        if "--send" not in argv:
            out(mail["subject"])
            out("")
            out(mail["text"])
            return 0
        if not cfg.get("enabled"):
            out('No report sent: report.json says "enabled": false (or is missing).')
            return 0
        n = send(mail, cfg, env=env, smtp=smtp)
        out("Report sent to %d address%s." % (n, "" if n == 1 else "es"))
        return 0
    except Refused as e:
        out("Report not sent: %s" % e)
        return 1
