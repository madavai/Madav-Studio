"""The fictional company's eight spreadsheets (sample/brenvo/requirement.md), written by a script.

    python3 tools/make-fictional.py [--out <folder>]     default: sample/brenvo/files/
    python3 tools/make-fictional.py --check [--out <folder>]
                                                        read the written files back and print the story of section 3 and the
                                                        agreements of the files, each against what the requirement asks

A made-up maker of premium electric bicycles, January 2025 to December 2026. The world is built first (countries, dealers,
sites, people, suppliers, the calendar with its weekends and holidays); every file is then derived from it, so the files agree:
finance's revenue of a month is the sum of that month's order lines, bicycles built are those sold plus the change in stock,
headcount by month follows the join and leave dates of the people list, a ticket names a model already delivered.

Every name of a person, dealer, supplier, campaign, agency and customer is invented; countries and cities are real places.
The same script always writes the same bytes: fixed seeds, no clock, and the workbook writer of tools/make-sample.py.
Standard library only.
"""
import argparse
import datetime as dt
import importlib.util
import math
import random
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "sample" / "brenvo" / "files"
SEED = 20250101
PLAN_2026 = 150_000_000                            # the revenue plan of 2026 (finance's revenue budget adds up to it)


def _sample_module():
    """tools/make-sample.py has a hyphen in its name, so it is loaded by path; only its workbook writer is used."""
    spec = importlib.util.spec_from_file_location("make_sample", str(Path(__file__).resolve().parent / "make-sample.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


workbook = _sample_module().workbook

D = dt.date
START, END = D(2025, 1, 1), D(2026, 12, 31)
MONTHS = [(y, m) for y in (2025, 2026) for m in range(1, 13)]
MI = {ym: i for i, ym in enumerate(MONTHS)}


def days_in(y, m):
    return ((D(y + (m == 12), m % 12 + 1, 1)) - D(y, m, 1)).days


def month_days(y, m):
    return [D(y, m, d) for d in range(1, days_in(y, m) + 1)]


def ymd(d):
    return d.isoformat()


def ymk(d):
    return (d.year, d.month)


def money(x):
    return round(x + 0.0, 2)


def allocate(total, weights):
    """Split a whole number over weights by the largest remainder: the parts always add up to the total."""
    s = float(sum(weights))
    if total <= 0 or s <= 0:
        return [0] * len(weights)
    raw = [total * w / s for w in weights]
    base = [int(math.floor(x)) for x in raw]
    left = total - sum(base)
    order = sorted(range(len(raw)), key=lambda i: (-(raw[i] - base[i]), i))
    for i in order[:left]:
        base[i] += 1
    return base


def pick(r, items, weights):
    return r.choices(items, weights=weights)[0]


# ---------------------------------------------------------------- the calendar
EASTER = {2025: D(2025, 4, 20), 2026: D(2026, 4, 5)}
CORPUS = {2025: D(2025, 6, 19), 2026: D(2026, 6, 4)}


def _common(y):
    e = EASTER[y]
    return {D(y, 1, 1), e - dt.timedelta(days=2), e + dt.timedelta(days=1), D(y, 5, 1), D(y, 12, 25), D(y, 12, 26)}


PLANT_HOLIDAYS = {
    "PT": {d for y in (2025, 2026) for d in {D(y, 4, 25), D(y, 6, 10), D(y, 8, 15), D(y, 10, 5), D(y, 11, 1), D(y, 12, 1),
                                               D(y, 12, 8), CORPUS[y]}},
    "PL": {d for y in (2025, 2026) for d in {D(y, 1, 6), D(y, 5, 3), D(y, 8, 15), D(y, 11, 1), D(y, 11, 11), CORPUS[y]}},
}
CLOSED = {2025: (D(2025, 8, 4), D(2025, 8, 15)), 2026: (D(2026, 8, 3), D(2026, 8, 14))}     # the plants' summer weeks


def plant_open(d, cc):
    if d.weekday() >= 5 or d in _common(d.year) or d in PLANT_HOLIDAYS[cc]:
        return False
    a, b = CLOSED[d.year]
    if a <= d <= b:
        return False
    if (d.month == 12 and d.day >= 24) or (d.month == 1 and d.day <= 2):
        return False
    return True


def shop_weight(d, channel):
    """How much a day sells, by channel: shops are shut on Sundays and holidays; online sells every day."""
    hol = d in _common(d.year) or d == EASTER[d.year]
    wd = d.weekday()
    if channel == "Online":
        return (0.5 if hol else 1.0) * (1.25 if wd >= 5 else 1.0)
    if hol or wd == 6:
        return 0.0
    if channel == "Showroom":
        return 1.7 if wd == 5 else 1.0
    if channel == "Fleet":
        return 0.0 if wd == 5 else 1.0
    return 0.55 if wd == 5 else 1.0


# ---------------------------------------------------------------- the world: places
REGIONS = {"Germany": "DACH", "Austria": "DACH", "Switzerland": "DACH",
           "Netherlands": "Benelux and France", "Belgium": "Benelux and France", "France": "Benelux and France",
           "Denmark": "Nordics and UK", "Sweden": "Nordics and UK", "Norway": "Nordics and UK", "United Kingdom": "Nordics and UK",
           "Italy": "South and East", "Spain": "South and East", "Poland": "South and East", "Portugal": "South and East"}
COUNTRIES = list(REGIONS)
NEW = ("Poland", "Portugal")                       # on sale from February 2026
SHARE25 = {"Germany": 30, "Netherlands": 21, "France": 9, "Belgium": 7, "Austria": 4.5, "Switzerland": 5, "Denmark": 4.5,
           "Sweden": 4, "Norway": 3.5, "United Kingdom": 6, "Italy": 3, "Spain": 2.5, "Poland": 0, "Portugal": 0}
NEW_SHARE = [0, 0.5, 1.0, 1.6, 2.0, 2.4, 2.8, 3.0, 3.2, 3.8, 4.0, 4.2]          # Poland and Portugal together, % of 2026's months
CITIES = {
    "Germany": ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Leipzig", "Dresden",
                "Freiburg", "Münster", "Hanover", "Nuremberg", "Bremen"],
    "Netherlands": ["Amsterdam", "Rotterdam", "Utrecht", "The Hague", "Eindhoven", "Groningen", "Haarlem", "Leiden", "Nijmegen",
                    "Zwolle"],
    "France": ["Paris", "Lyon", "Bordeaux", "Nantes", "Strasbourg", "Lille", "Grenoble", "Toulouse"],
    "Belgium": ["Brussels", "Antwerp", "Ghent", "Leuven", "Bruges", "Liège"],
    "Austria": ["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck"],
    "Switzerland": ["Zurich", "Geneva", "Basel", "Bern", "Lausanne", "Lucerne"],
    "Denmark": ["Copenhagen", "Aarhus", "Odense", "Aalborg"],
    "Sweden": ["Stockholm", "Gothenburg", "Malmö", "Uppsala"],
    "Norway": ["Oslo", "Bergen", "Trondheim", "Stavanger"],
    "United Kingdom": ["London", "Manchester", "Bristol", "Edinburgh", "Cambridge", "Leeds"],
    "Italy": ["Milan", "Turin", "Bologna", "Florence", "Verona"],
    "Spain": ["Madrid", "Barcelona", "Valencia", "Seville", "Bilbao"],
    "Poland": ["Warsaw", "Kraków", "Wrocław", "Gdańsk", "Poznań"],
    "Portugal": ["Lisbon", "Porto", "Braga", "Aveiro"],
}
DEALERS_PER = {"Germany": 60, "Netherlands": 40, "France": 22, "Belgium": 15, "Austria": 10, "Switzerland": 10, "Denmark": 9,
               "Sweden": 9, "Norway": 7, "United Kingdom": 13, "Italy": 9, "Spain": 8, "Poland": 4, "Portugal": 4}
SHOWROOMS = [("Amsterdam", "Netherlands"), ("Rotterdam", "Netherlands"), ("Utrecht", "Netherlands"), ("Berlin", "Germany"),
             ("Hamburg", "Germany"), ("Munich", "Germany"), ("Frankfurt", "Germany"), ("Paris", "France"),
             ("Vienna", "Austria"), ("Zurich", "Switzerland"), ("Copenhagen", "Denmark"), ("London", "United Kingdom")]
FLEET_PER = {"Germany": 8, "Netherlands": 7, "Belgium": 3, "France": 4, "Austria": 2, "Switzerland": 2, "Denmark": 2,
             "United Kingdom": 4}
SALES_OFFICES = [("Frankfurt", "Germany"), ("Paris", "France"), ("London", "United Kingdom"), ("Stockholm", "Sweden"),
                 ("Vienna", "Austria"), ("Zurich", "Switzerland"), ("Milan", "Italy"), ("Madrid", "Spain"),
                 ("Warsaw", "Poland"), ("Lisbon", "Portugal")]
HEAD, PLANT1, PLANT2, SERVICE = "Head office Amsterdam", "Plant 1 Aveiro", "Plant 2 Wrocław", "Service centre Cologne"
SITE_COUNTRY = {HEAD: "Netherlands", PLANT1: "Portugal", PLANT2: "Poland", SERVICE: "Germany"}
SITE_COUNTRY.update({"Showroom " + c: k for c, k in SHOWROOMS})
SITE_COUNTRY.update({"Sales office " + c: k for c, k in SALES_OFFICES})
# whose account managers look after a country's dealers
ACCOUNT_SITE = {"Germany": "Sales office Frankfurt", "Austria": "Sales office Vienna", "Switzerland": "Sales office Zurich",
                "Netherlands": HEAD, "Belgium": HEAD, "France": "Sales office Paris", "United Kingdom": "Sales office London",
                "Denmark": "Sales office Stockholm", "Sweden": "Sales office Stockholm", "Norway": "Sales office Stockholm",
                "Italy": "Sales office Milan", "Spain": "Sales office Madrid", "Poland": "Sales office Warsaw",
                "Portugal": "Sales office Lisbon"}

# ---------------------------------------------------------------- the world: products
MODELS = ["City", "Touring", "Cargo", "Flagship"]
LIST = {2025: {"City": 2899, "Touring": 3899, "Cargo": 5399, "Flagship": 6799},
        2026: {"City": 2949, "Touring": 3949, "Cargo": 5449, "Flagship": 6799}}
UNIT_COST = {"City": 1640.0, "Touring": 2190.0, "Cargo": 3010.0, "Flagship": 3480.0}       # before the yearly calibration
FLAGSHIP_ON = D(2026, 3, 9)                         # the first deliveries; the launch campaign starts in February
SIZES, SIZE_W = ["S", "M", "L"], [26, 45, 29]
COLOURS, COLOUR_W = ["Graphite", "Sand", "Forest green", "Pearl white"], [38, 22, 18, 22]
ACCESSORIES = [("Spare battery", 689, 34), ("Child seat", 189, 10), ("Rack", 84, 22), ("Helmet", 119, 18),
               ("Lock", 95, 20), ("Service plan", 249, 12)]
TIER_DISCOUNT = {"Gold": 0.215, "Silver": 0.19, "Bronze": 0.165}
MIX25 = {"City": 45, "Touring": 34, "Cargo": 21}
MIX26 = {"City": 50, "Touring": 32, "Cargo": 18}
FLAG_SHARE = [0, 0, 0.035, 0.07, 0.08, 0.10, 0.14, 0.16, 0.18, 0.21, 0.222, 0.232]    # units, 2026's months

# ---------------------------------------------------------------- names (all invented)
GIVEN_F = ["Anna", "Sofie", "Emma", "Lena", "Marta", "Inês", "Zoë", "Hélène", "Chloé", "Noémie", "Małgorzata", "Agnieszka",
           "Joana", "Beatriz", "Ingrid", "Astrid", "Freya", "Mila", "Elif", "Sara", "Laura", "Giulia", "Lucía", "Carmen",
           "Ewa", "Katarzyna", "Mette", "Saskia", "Fleur", "Anaïs", "Léa", "Maja", "Nora", "Ida", "Yara", "Amira", "Priya",
           "Klara", "Rita", "Teresa", "Lotte", "Femke", "Julia", "Paula", "Rosa", "Marie", "Hanna", "Elena", "Bianca", "Aoife"]
GIVEN_M = ["Lukas", "Jonas", "Daan", "Sem", "Thijs", "Mathis", "Hugo", "Jürgen", "Søren", "Björn", "Łukasz", "Piotr",
           "Tomasz", "João", "Tiago", "Rui", "Íñigo", "Pablo", "Marco", "Luca", "Matteo", "Olivier", "Rémi", "Bastien",
           "Mikkel", "Anders", "Erik", "Lars", "Henrik", "Felix", "Max", "Niklas", "Pieter", "Bram", "Ruben", "Omar", "Karim",
           "Arjun", "Mehmet", "Emil", "Oskar", "Filip", "Jakub", "Mateusz", "Duarte", "Nuno", "André", "Stefan", "Tobias", "Kai"]
SYL_A = ["Tov", "Mar", "Kel", "Bran", "Dor", "Vel", "Quin", "Sar", "Hal", "Orv", "Ren", "Zal", "Mird", "Fen", "Lor", "Cav",
         "Ost", "Pell", "Tarn", "Ves", "Grim", "Nol", "Ash", "Brev", "Brün", "Søl", "Mél", "Kjø", "Ández", "Wol", "Ferr", "Jask"]
SYL_B = ["askin", "ovar", "ennick", "ulo", "ethra", "imont", "orwick", "anzi", "elby", "issot", "uvan", "aleth", "oncu",
         "everin", "astro", "olmy", "indel", "arrow", "ezka", "umbre", "edal", "ivaz", "onne", "urek"]
DEALER_WORDS = {"Germany": ["Radhaus", "Zweirad", "Fahrradwerk", "Radsport"], "Austria": ["Radhaus", "Zweirad", "Radsport"],
                "Switzerland": ["Velowerk", "Radhaus", "Zweirad"], "Netherlands": ["Fietsen", "Tweewielers", "Fietshuis", "Rijwielen"],
                "Belgium": ["Fietsen", "Vélos", "Tweewielers"], "France": ["Cycles", "Vélos", "Atelier Vélo"],
                "United Kingdom": ["Cycles", "Bike Works", "Bicycles"], "Denmark": ["Cykler"], "Sweden": ["Cykel"],
                "Norway": ["Sykkel"], "Italy": ["Cicli", "Bici"], "Spain": ["Bicis", "Ciclos"], "Poland": ["Rowery"],
                "Portugal": ["Bicicletas"]}
FLEET_WORDS = ["Logistics", "Care", "Energy", "Insurance", "Engineering", "Foods", "Health", "Software", "Housing", "Transport",
               "Pharma", "Utilities"]


class Namer:
    def __init__(self, r):
        self.r, self.used = r, set()

    def word(self):
        while True:
            w = self.r.choice(SYL_A) + self.r.choice(SYL_B)
            w = w[0] + w[1:].lower()
            if w not in self.used:
                return w

    def unique(self, make):
        for _ in range(1000):
            n = make()
            if n not in self.used:
                self.used.add(n)
                return n
        raise RuntimeError("no free name")


# ---------------------------------------------------------------- the world itself
class World:
    def __init__(self):
        r = self.r = random.Random(SEED)
        self.namer = Namer(r)
        self.dealers = []                    # dict: name, country, city, tier, weight, since
        for c in COUNTRIES:
            n = DEALERS_PER[c]
            cities = CITIES[c]
            for i in range(n):
                tier = "Gold" if i < max(1, n * 0.13) else "Silver" if i < n * 0.45 else "Bronze"
                w = 1.0 / (i + 2.5) ** 0.95 * (1.3 if tier == "Gold" else 1.0) * r.uniform(0.75, 1.3)
                city = cities[0] if i % 4 == 0 else pick(r, cities, [len(cities) - k + 2 for k in range(len(cities))])
                words = DEALER_WORDS[c]

                def make():
                    s = self.namer.word()
                    word = r.choice(words)
                    return "%s %s" % (word, s) if r.random() < 0.5 else "%s %s" % (s, word)
                self.dealers.append({"name": self.namer.unique(make), "country": c, "city": city, "tier": tier, "weight": w,
                                     "since": D(2026, 2, 1) if c in NEW else START})
        self.fleet = []
        for c in COUNTRIES:
            for i in range(FLEET_PER.get(c, 0)):
                self.fleet.append({"name": self.namer.unique(lambda: "%s %s" % (self.namer.word(), r.choice(FLEET_WORDS))),
                                   "country": c, "city": pick(r, CITIES[c], [3] + [1] * (len(CITIES[c]) - 1)),
                                   "weight": r.uniform(0.4, 1.6)})
        self.showrooms = [{"name": "Showroom " + city, "city": city, "country": c, "weight": r.uniform(0.8, 1.25)}
                          for city, c in SHOWROOMS]
        self.people = People(r, self.namer).people


# ---------------------------------------------------------------- people
LEVELS = ["Operator", "Specialist", "Senior", "Lead", "Manager", "Director"]
FLOOR_MIX = [82, 9, 4, 4, 1]                  # teams on a plant's floor, a warehouse, rider care
OFFICE_MIX = [8, 50, 23, 11, 8]
ROLES = {
    "Production": ["Assembler", "Line technician", "Senior technician", "Shift lead", "Production manager", "Director of operations"],
    "Quality": ["Inspector", "Quality engineer", "Senior quality engineer", "Quality lead", "Quality manager", "Director of quality"],
    "Supply chain": ["Warehouse operator", "Planner", "Senior planner", "Logistics lead", "Supply chain manager", "Director of supply chain"],
    "Engineering and design": ["Lab technician", "Engineer", "Senior engineer", "Lead engineer", "Engineering manager", "Director of engineering"],
    "Sales": ["Sales assistant", "Sales advisor", "Senior sales advisor", "Sales team lead", "Sales manager", "Sales director"],
    "Marketing": ["Marketing assistant", "Marketing specialist", "Senior marketing specialist", "Marketing lead", "Marketing manager", "Marketing director"],
    "Customer service": ["Service agent", "Service technician", "Senior service technician", "Service team lead", "Service manager", "Director of customer service"],
    "Finance": ["Accounts assistant", "Accountant", "Senior controller", "Finance lead", "Finance manager", "Finance director"],
    "People team": ["People assistant", "People partner", "Senior people partner", "People lead", "People manager", "People director"],
    "IT": ["Service desk agent", "Developer", "Senior developer", "Tech lead", "IT manager", "IT director"],
}
TEAM_ROLE = {("Purchasing", 1): "Buyer", ("Purchasing", 2): "Senior buyer", ("Dealer sales", 1): "Account manager",
             ("Dealer sales", 2): "Senior account manager", ("Fleet sales", 1): "Fleet account manager",
             ("Online sales", 1): "E-commerce specialist", ("Showroom", 1): "Showroom advisor"}
FUNCTIONS = list(ROLES)
FLOOR_TEAMS = {"Assembly", "Pre-assembly", "Paint shop", "Warehouse", "Inspection", "Rider care", "Spare parts", "Showroom"}
# (site, function, team, people at the start of 2025)
START_TEAMS = [
    (HEAD, "Engineering and design", "Product design", 25), (HEAD, "Engineering and design", "Electrical engineering", 20),
    (HEAD, "Engineering and design", "Mechanical engineering", 22), (HEAD, "Engineering and design", "Testing lab", 10),
    (HEAD, "Marketing", "Brand and content", 14), (HEAD, "Marketing", "Digital marketing", 14), (HEAD, "Marketing", "Market research", 6),
    (HEAD, "Finance", "Accounting", 12), (HEAD, "Finance", "Controlling", 10), (HEAD, "Finance", "Treasury", 4),
    (HEAD, "People team", "Recruitment", 6), (HEAD, "People team", "People partners", 8),
    (HEAD, "IT", "Applications", 14), (HEAD, "IT", "Infrastructure", 9), (HEAD, "IT", "Data", 7),
    (HEAD, "Sales", "Online sales", 12), (HEAD, "Sales", "Fleet sales", 8), (HEAD, "Sales", "Dealer sales", 10),
    (HEAD, "Supply chain", "Planning", 8), (HEAD, "Supply chain", "Purchasing", 6), (HEAD, "Quality", "Quality engineering", 6),
    (HEAD, "Customer service", "Dealer support", 5),
    (PLANT1, "Production", "Assembly", 250), (PLANT1, "Production", "Pre-assembly", 45), (PLANT1, "Production", "Paint shop", 30),
    (PLANT1, "Quality", "Inspection", 32), (PLANT1, "Supply chain", "Warehouse", 22), (PLANT1, "Supply chain", "Purchasing", 6),
    (PLANT1, "Engineering and design", "Process engineering", 8), (PLANT1, "Finance", "Plant finance", 4),
    (PLANT1, "People team", "Plant people team", 3), (PLANT1, "IT", "Plant IT", 3),
    (PLANT2, "Production", "Assembly", 140), (PLANT2, "Production", "Pre-assembly", 25), (PLANT2, "Quality", "Inspection", 16),
    (PLANT2, "Supply chain", "Warehouse", 14), (PLANT2, "Supply chain", "Purchasing", 4),
    (PLANT2, "Engineering and design", "Process engineering", 5), (PLANT2, "Finance", "Plant finance", 3),
    (PLANT2, "People team", "Plant people team", 2), (PLANT2, "IT", "Plant IT", 2),
    (SERVICE, "Customer service", "Rider care", 38), (SERVICE, "Customer service", "Technical support", 28),
    (SERVICE, "Customer service", "Orders and billing", 12), (SERVICE, "Quality", "Field quality", 5),
    (SERVICE, "Supply chain", "Spare parts", 8),
] + [("Showroom " + c, "Sales", "Showroom", 5) for c, _ in SHOWROOMS] + [
    ("Sales office Frankfurt", "Sales", "Dealer sales", 9), ("Sales office Frankfurt", "Sales", "Fleet sales", 3),
    ("Sales office Paris", "Sales", "Dealer sales", 5), ("Sales office London", "Sales", "Dealer sales", 5),
    ("Sales office Stockholm", "Sales", "Dealer sales", 5), ("Sales office Vienna", "Sales", "Dealer sales", 3),
    ("Sales office Zurich", "Sales", "Dealer sales", 3), ("Sales office Milan", "Sales", "Dealer sales", 3),
    ("Sales office Madrid", "Sales", "Dealer sales", 3),
] + [("Sales office " + c, "Marketing", "Field marketing", 1) for c, _ in SALES_OFFICES[:8]]
COUNTRY_PAY = {"Netherlands": 1.0, "Germany": 1.0, "Austria": 0.95, "Switzerland": 1.35, "France": 0.95, "United Kingdom": 0.98,
               "Sweden": 0.97, "Denmark": 1.08, "Norway": 1.1, "Italy": 0.82, "Spain": 0.78, "Poland": 0.48, "Portugal": 0.5,
               "Belgium": 0.98}
LEVEL_PAY = [34000, 52000, 66000, 76000, 92000, 135000]
ATTRITION = {2025: 0.16, 2026: 0.12}
LEAVE_SEASON = [1.25, 0.9, 0.9, 0.95, 0.9, 1.05, 1.1, 1.1, 1.15, 0.95, 0.85, 0.9]


class Person:
    __slots__ = ("pid", "name", "site", "country", "function", "team", "role", "level", "contract", "wtime", "gender", "born",
                 "join", "leave", "reason", "salary", "manager", "seq")


class People:
    def __init__(self, r, namer):
        self.r, self.namer, self.people, self.names = r, namer, [], set()
        for site, fn, team, n in START_TEAMS:
            for _ in range(n):
                frac = r.random() ** 0.75
                start = D(2022, 6, 1) if site == PLANT2 else D(2021, 3, 1)
                j = start + dt.timedelta(days=int(frac * ((D(2024, 12, 20) - start).days)))
                self.add(site, fn, team, j, level=None)
        for fn in FUNCTIONS:                                       # one director per function
            self.add(PLANT1 if fn == "Production" else HEAD, fn, "Management", D(2021, 3, 1) + dt.timedelta(days=r.randint(0, 500)),
                     level=5)
        self.simulate()
        self.finish()

    def add(self, site, fn, team, join, level=None, contract=None):
        r = self.r
        p = Person()
        p.site, p.country, p.function, p.team, p.join = site, SITE_COUNTRY[site], fn, team, join
        if level is None:
            level = pick(r, range(5), FLOOR_MIX if team in FLOOR_TEAMS else OFFICE_MIX)
        p.level = LEVELS[level]
        p.role = TEAM_ROLE.get((team, level), ROLES[fn][level])
        floor = team in FLOOR_TEAMS
        if contract is None:
            contract = pick(r, ["Permanent", "Fixed term", "Agency"], [70, 15, 15] if fn == "Production" else [86, 10, 4] if floor else [90, 8, 2])
        if level >= 3:
            contract = "Permanent"
        p.contract = contract
        p.wtime = "Part time" if r.random() < (0.18 if site.startswith("Showroom") or fn == "Customer service" else 0.09) else "Full time"
        p.gender = "Not stated" if r.random() < 0.012 else pick(r, ["Woman", "Man"], [32, 68] if fn in ("Production", "IT") else [52, 48])
        p.born = join.year - r.randint(19 + 3 * level, 30 + 6 * level)
        given = GIVEN_F if p.gender == "Woman" else GIVEN_M if p.gender == "Man" else GIVEN_F + GIVEN_M

        def make():
            return "%s %s" % (r.choice(given), self.namer.word())
        p.name = self.namer.unique(make)
        pay = LEVEL_PAY[level] * COUNTRY_PAY[p.country] * r.uniform(0.9, 1.12) * (0.8 if floor and level == 0 else 1.0)
        if p.wtime == "Part time":
            pay *= r.choice([0.5, 0.6, 0.8])
        p.salary = int(pay) + r.randint(1, 97)
        p.leave, p.reason, p.manager = None, "", ""
        p.seq = len(self.people)
        self.people.append(p)
        return p

    def active(self, d):
        return [p for p in self.people if p.join <= d and (p.leave is None or p.leave >= d)]

    def simulate(self):
        r = self.r
        pending = []                                                  # (join date, template person) replacements
        growth = {(2025, m): n for m, n in [(2, 8), (3, 10), (4, 9), (5, 6), (6, 4), (9, 5), (10, 4)]}
        growth.update({(2026, m): n for m, n in [(3, 6), (4, 6), (5, 5), (6, 5), (9, 6), (10, 6), (11, 4)]})
        for (y, m) in MONTHS:
            first = D(y, m, 1)
            # joiners of the month: replacements, then growth, then the year's own hiring
            for jd, t in [x for x in pending if ymk(x[0]) == (y, m)]:
                self.add(t.site, t.function, t.team, jd, level=LEVELS.index(t.level) if t.level != "Director" else 5)
            pending = [x for x in pending if ymk(x[0]) != (y, m)]
            for _ in range(growth.get((y, m), 0)):
                site, fn, team = pick(r, [(PLANT1, "Production", "Assembly"), (PLANT2, "Production", "Assembly"),
                                          (HEAD, "Engineering and design", "Electrical engineering"), (HEAD, "IT", "Data"),
                                          (HEAD, "Sales", "Online sales"), (SERVICE, "Customer service", "Rider care")],
                                      [30, 20, 12, 8, 14, 16])[:3]
                self.add(site, fn, team, first + dt.timedelta(days=r.randint(0, 20)))
            if (y, m) == (2026, 1):                                    # the two new sales offices
                for city, n in (("Warsaw", 6), ("Lisbon", 5)):
                    for k in range(n):
                        self.add("Sales office " + city, "Sales", "Dealer sales", D(2026, 1, 5 + k), level=1 if k else 4)
                    self.add("Sales office " + city, "Marketing", "Field marketing", D(2026, 1, 12), level=1)
            if (y, m) in ((2026, 7), (2026, 8)):                       # the hiring wave at Plant 2: 85 people
                n = 42 if m == 7 else 43
                for k in range(n):
                    team = "Assembly" if k % 5 else "Pre-assembly"
                    self.add(PLANT2, "Production", team, first + dt.timedelta(days=r.randint(0, 18)),
                             level=0 if k % 14 else 3, contract=pick(r, ["Permanent", "Fixed term", "Agency"], [40, 35, 25]))
            # leavers of the month
            here = [p for p in self.active(first) if p.join < first and p.level != "Director"]
            n = int(round(ATTRITION[y] * len(here) / 12 * LEAVE_SEASON[m - 1] / (sum(LEAVE_SEASON) / 12)))
            weights = []
            for p in here:
                w = {"Production": 1.35, "Customer service": 1.3, "Sales": 1.1}.get(p.function, 0.7)
                w *= {"Agency": 2.2, "Fixed term": 1.5}.get(p.contract, 1.0)
                if (first - p.join).days < 365:
                    w *= 1.4
                weights.append(w)
            chosen = set()
            while len(chosen) < n:
                chosen.add(pick(r, range(len(here)), weights))
            for i in sorted(chosen):
                p = here[i]
                p.leave = first + dt.timedelta(days=r.randint(0, days_in(y, m) - 1))
                age = y - p.born
                if p.contract != "Permanent" and r.random() < 0.7:
                    p.reason = "End of contract"
                elif age >= 60 and r.random() < 0.6:
                    p.reason = "Retired"
                else:
                    p.reason = pick(r, ["Resigned", "Dismissed", "Retired"], [86, 11, 3])
                if r.random() < 0.9:
                    jd = p.leave + dt.timedelta(days=r.randint(20, 60))
                    if jd <= END:
                        pending.append((jd, p))

    def finish(self):
        """IDs in the order people joined; managers; a few people's working-time changes are not modelled."""
        self.people.sort(key=lambda p: (p.join, p.seq))
        for i, p in enumerate(self.people):
            p.pid = "P%05d" % (10001 + i)
        r = self.r
        for p in self.people:
            lv = LEVELS.index(p.level)
            if lv == 5:
                p.manager = ""
                continue
            at = p.join
            same = [q for q in self.people if q is not p and q.function == p.function and q.site == p.site
                    and LEVELS.index(q.level) in (3, 4) and LEVELS.index(q.level) > lv and q.join <= at
                    and (q.leave is None or q.leave >= at)]
            if lv < 3 and same:
                p.manager = r.choice(same).name
            else:
                d = [q for q in self.people if q.function == p.function and q.level == "Director"]
                p.manager = d[0].name


# ---------------------------------------------------------------- 4.1 sales orders
REV25 = 127.0e6
REV_W = {2025: [4.0, 4.5, 6.5, 9.0, 9.5, 9.5, 11.5, 10.5, 13.0, 8.0, 6.0, 8.0],
         2026: [4.2, 4.6, 8.0, 10.4, 9.0, 9.44, 12.6, 13.0, 17.8, 10.6, 7.8, 10.42]}
ONLINE = {2025: [22.0] * 12, 2026: [23, 23.5, 24, 25, 26, 26.5, 27.5, 28, 29, 30.5, 31, 31.5]}


def country_shares(y, m):
    base = {c: SHARE25[c] for c in COUNTRIES}
    new = NEW_SHARE[m - 1] if y == 2026 else 0.0
    tot = sum(base.values())
    out = {c: base[c] / tot * (100 - new) / 100 for c in COUNTRIES}
    out["Poland"], out["Portugal"] = new * 0.55 / 100, new * 0.45 / 100
    return out


def delivery_extra(d):
    """Days the battery shortage adds to a delivery, by order date."""
    if D(2026, 4, 14) <= d <= D(2026, 4, 30):
        return 13
    if D(2026, 5, 1) <= d <= D(2026, 6, 30):
        return 22 if d.month == 5 else 21
    if D(2026, 7, 1) <= d <= D(2026, 7, 31):
        return max(0, 10 - (d.day // 3))
    return 0


def people_at(people, d, test):
    return [p for p in people if p.join <= d and (p.leave is None or p.leave >= d) and test(p)]


def sales(w):
    r = random.Random(SEED + 1)
    dealers_by = {c: [x for x in w.dealers if x["country"] == c] for c in COUNTRIES}
    rooms_by = {c: [x for x in w.showrooms if x["country"] == c] for c in COUNTRIES}
    fleet_by = {c: [x for x in w.fleet if x["country"] == c] for c in COUNTRIES}
    sales_people = [p for p in w.people if p.function == "Sales" and p.level != "Director"]
    pools = {}

    def seller(d, key, test):
        """A salesperson of the pool, active on the day; the pool is kept by month."""
        k = (key, d.year, d.month)
        if k not in pools:
            mid = D(d.year, d.month, 15)
            got = people_at(sales_people, mid, test) or people_at(sales_people, mid, lambda p: p.site == HEAD)
            pools[k] = got
        return r.choice(pools[k]).name

    lines = []
    for (y, m) in MONTHS:
        target = REV25 * REV_W[y][m - 1] / 100
        cs = country_shares(y, m)
        online = ONLINE[y][m - 1] / 100
        rest = 1 - online
        room_cov = sum(cs[c] for c in COUNTRIES if rooms_by[c])
        fleet_cov = sum(cs[c] for c in COUNTRIES if fleet_by[c])
        room_share, fleet_share = 0.09 / 0.78 * rest / room_cov, 0.07 / 0.78 * rest / fleet_cov
        days = month_days(y, m)
        if y == 2026:
            fl = FLAG_SHARE[m - 1]
            mix = {k: v * (1 - fl) for k, v in MIX26.items()}
            mix["Flagship"] = fl * sum(MIX26.values())
        else:
            mix = dict(MIX25)
        for c in COUNTRIES:
            if cs[c] <= 0:
                continue
            chans = {"Online": online, "Showroom": room_share if rooms_by[c] else 0, "Fleet": fleet_share if fleet_by[c] else 0}
            chans["Dealer"] = 1 - sum(chans.values())
            for ch in ("Dealer", "Showroom", "Online", "Fleet"):
                if chans[ch] <= 0:
                    continue
                cell = target * cs[c] * chans[ch]
                lines += cell_orders(r, w, y, m, c, ch, cell, days, mix, dealers_by[c], rooms_by[c], fleet_by[c], seller)
    # order IDs by date, then the lines in that order
    lines.sort(key=lambda x: (x["date"], x["okey"], x["line"]))
    ids, n = {}, 0
    for x in lines:
        if x["okey"] not in ids:
            n += 1
            ids[x["okey"]] = "SO-%06d" % (100000 + n)
        x["id"] = ids[x["okey"]]
    # cost of goods: the models' unit costs, a little higher while batteries were flown in, then set so that the gross
    # profit share of each year is the requirement's (35% in 2025, 34% in 2026)
    for x in lines:
        if x["line_kind"] == "Bicycle":
            bump = 1.035 if D(2026, 4, 1) <= x["date"] <= D(2026, 9, 30) else 1.0
            x["cost"] = x["units"] * UNIT_COST[x["model"]] * bump * r.uniform(0.985, 1.015)
        else:
            x["cost"] = x["rev"] * x["accfrac"] * r.uniform(0.97, 1.03)
    for y, share in ((2025, 0.35), (2026, 0.34)):
        sel = [x for x in lines if x["date"].year == y]
        rev = sum(x["rev"] for x in sel)
        cost = sum(x["cost"] for x in sel)
        f = (1 - share) * rev / cost
        for x in sel:
            x["cost"] = money(x["cost"] * f)
    return lines


def cell_orders(r, w, y, m, c, ch, budget, days, mix, dealers, rooms, fleets, seller):
    """Orders of one month, country and channel until the channel's revenue there is reached: 92% bicycles, 8% accessories."""
    out = []
    dw = [shop_weight(d, ch) for d in days]
    if ch == "Dealer":
        dealers = [x for x in dealers if x["since"] <= days[-1]]
        if not dealers:
            return out
    models = [k for k in MODELS if mix.get(k, 0) > 0]
    mw = [mix[k] for k in models]
    bikes, acc = budget * 0.92, budget * 0.08
    got, orders = 0.0, []
    while got < bikes:
        d = pick(r, days, dw)
        if ch == "Dealer":
            dd = [x for x in dealers if x["since"] <= d] or dealers
            who = pick(r, dd, [x["weight"] for x in dd])
            name, city, tier = who["name"], who["city"], who["tier"]
            sp = seller(d, ("dealer", c), lambda p, c=c: p.site == ACCOUNT_SITE[c] and p.team == "Dealer sales")
            ctype = "Business" if r.random() < 0.12 else "Private"
        elif ch == "Showroom":
            who = pick(r, rooms, [x["weight"] for x in rooms])
            name, city, tier = who["name"], who["city"], ""
            sp = seller(d, ("room", who["name"]), lambda p, s=who["name"]: p.site == s)
            ctype = "Business" if r.random() < 0.08 else "Private"
        elif ch == "Online":
            name, city, tier = "Online", pick(r, CITIES[c], [len(CITIES[c]) - k + 3 for k in range(len(CITIES[c]))]), ""
            sp = seller(d, ("online",), lambda p: p.team == "Online sales")
            ctype = "Business" if r.random() < 0.03 else "Private"
        else:
            who = pick(r, fleets, [x["weight"] for x in fleets])
            name, city, tier = who["name"], who["city"], ""
            sp = seller(d, ("fleet",), lambda p: p.team == "Fleet sales")
            ctype = "Business"
        if ctype == "Business":
            pay = "Leased" if ch == "Fleet" or r.random() < 0.7 else "Paid in full"
        else:
            pay = pick(r, ["Paid in full", "Financed", "Leased"], [58, 30, 12])
        nlines = pick(r, [1, 2, 3], [62, 28, 10]) if ch == "Dealer" else pick(r, [1, 2], [65, 35]) if ch == "Fleet" else 1
        okey = (y, m, c, ch, len(orders))
        base_days = {"Dealer": r.randint(7, 13), "Showroom": r.randint(4, 9), "Online": r.randint(7, 13), "Fleet": r.randint(11, 20)}[ch]
        dlv = base_days + delivery_extra(d)
        order_lines = []
        avail = [k for k in models if k != "Flagship" or d >= FLAGSHIP_ON]
        aw = [mix[k] for k in avail]
        for li in range(nlines):
            model = pick(r, avail, aw)
            if ch == "Dealer":
                units = pick(r, [1, 2, 3, 4, 6], [50, 27, 12, 7, 4])
            elif ch == "Fleet":
                units = r.randint(3, 24)
            else:
                units = 2 if r.random() < 0.04 else 1
            lp = LIST[y][model]
            if ch == "Dealer":
                disc = TIER_DISCOUNT[tier] + r.uniform(-0.008, 0.012)
            elif ch == "Fleet":
                disc = r.uniform(0.11, 0.15)
            elif ch == "Online":
                disc = r.choice([0, 0, 0, 0.03, 0.05]) + (0.04 if m == 11 else 0)
            else:
                disc = r.choice([0, 0, 0, 0, 0.02, 0.04])
            rev = money(units * lp * (1 - disc))
            order_lines.append({"date": d, "okey": okey, "line": li, "country": c, "city": city, "channel": ch, "dealer": name,
                                "tier": tier, "line_kind": "Bicycle", "model": model, "size": pick(r, SIZES, SIZE_W),
                                "colour": pick(r, COLOURS, COLOUR_W), "ctype": ctype, "pay": pay, "seller": sp,
                                "units": units, "rev": rev, "disc": money(units * lp - rev), "list": lp, "days": dlv})
        value = sum(x["rev"] for x in order_lines)
        if got + value / 2 > bikes and got > 0:
            break
        got += value
        orders.append(order_lines)
        out += order_lines
    # accessories: on an order already there (most), or an order of their own
    got = 0.0
    while got < acc and orders:
        item, lp, aw_ = ACCESSORIES[pick(r, range(len(ACCESSORIES)), [a[2] for a in ACCESSORIES])]
        if r.random() < 0.72:
            o = r.choice(orders)
            head = o[0]
            units = pick(r, [1, 2, 3, 5], [40, 30, 20, 10]) if ch in ("Dealer", "Fleet") else 1
            x = dict(head)
            x["line"] = len(o)
            dlv = head["days"]
            bought = head["model"]
        else:
            d = pick(r, days, dw)
            head = r.choice(orders)[0]
            x = dict(head)
            x["date"], x["okey"], x["line"] = d, head["okey"] + ("a", len(out)), 0
            x["model"] = pick(r, [k for k in MODELS if k != "Flagship" or d >= FLAGSHIP_ON], None)
            units = r.randint(2, 12) if ch == "Dealer" else 1
            dlv = r.randint(3, 7) + delivery_extra(d) // 2
            bought = "-"
        lp = lp + (0 if y == 2025 else 6)
        disc = (TIER_DISCOUNT[x["tier"]] + 0.06) if ch == "Dealer" else 0.12 if ch == "Fleet" else r.choice([0, 0, 0.05, 0.1])
        rev = money(units * lp * (1 - disc))
        if got + rev / 2 > acc and got > 0:
            break
        x.update({"line_kind": "Accessory", "item": item, "bought": bought, "size": "-", "colour": "-", "units": units, "rev": rev, "disc": money(units * lp - rev),
                  "list": lp, "days": dlv, "accfrac": 0.47 if item != "Service plan" else 0.2})
        got += rev
        out.append(x)
        if x["line"]:
            o.append(x)
    return out


def sales_rows(lines):
    r = random.Random(SEED + 2)
    head = ["Order date", "Order ID", "Country", "Region", "City", "Channel", "Dealer", "Dealer tier", "Product line", "Product",
            "Bought with", "Frame size", "Colour", "Customer type", "Payment", "Salesperson", "Status", "Units", "Revenue (EUR)",
            "Discount (EUR)", "Cost of goods (EUR)", "Gross profit (EUR)", "List price (EUR)", "Days to deliver"]
    rows = [head]
    for x in lines:
        if x["date"] + dt.timedelta(days=x["days"]) > END:
            status = "Waiting"
        elif x["line_kind"] == "Bicycle" and x["ctype"] == "Private" and r.random() < (0.028 if x["channel"] == "Online" else 0.009):
            status = "Returned"
        else:
            status = "Delivered"
        rows.append([ymd(x["date"]), x["id"], x["country"], REGIONS[x["country"]], x["city"], x["channel"], x["dealer"],
                     x["tier"] or None, x["line_kind"], x.get("item", x["model"]), x.get("bought", "-"),
                     x["size"], x["colour"], x["ctype"], x["pay"],
                     x["seller"], status, x["units"], x["rev"], x["disc"], x["cost"], money(x["rev"] - x["cost"]), x["list"],
                     x["days"]])
    return rows


# ---------------------------------------------------------------- 4.3 production
LINES = {"Line 1": PLANT1, "Line 2": PLANT1, "Line 3": PLANT1, "Line 4": PLANT1, "Line 5": PLANT2, "Line 6": PLANT2,
         "Line 7": PLANT2}
PLANT_CC = {PLANT1: "PT", PLANT2: "PL"}
PERF = {(2026, 4): 0.90, (2026, 5): 0.78, (2026, 6): 0.85, (2026, 7): 0.94, (2026, 8): 1.0, (2026, 9): 1.045}
PLAN_UP = {(2026, 4): 1.10, (2026, 5): 1.12, (2026, 6): 1.12, (2026, 7): 1.10, (2026, 8): 1.08, (2026, 9): 1.06}
DEFECT = {(2026, 1): 2.1, (2026, 2): 2.05, (2026, 3): 2.15, (2026, 4): 3.9, (2026, 5): 6.9, (2026, 6): 6.6, (2026, 7): 4.0,
          (2026, 8): 2.9, (2026, 9): 2.3, (2026, 10): 1.75, (2026, 11): 1.7, (2026, 12): 1.65}


def model_lines(model, y, m):
    if model == "City":
        return ["Line 1", "Line 5"] + (["Line 4"] if (y, m) < (2026, 2) else [])
    return {"Touring": ["Line 2", "Line 6"], "Cargo": ["Line 3", "Line 7"], "Flagship": ["Line 4"]}[model]


def production(w, lines):
    r = random.Random(SEED + 3)
    sold = {k: [0] * 24 for k in MODELS}
    for x in lines:
        if x["line_kind"] == "Bicycle":
            sold[x["model"]][MI[ymk(x["date"])]] += x["units"]
    wd = {}
    for (y, m) in MONTHS:
        for pl, cc in PLANT_CC.items():
            wd[(pl, y, m)] = [d for d in month_days(y, m) if plant_open(d, cc)]
    plan, built, stock0 = {}, {}, {}
    for k in MODELS:
        p = [0.0] * 24
        for y in (2025, 2026):
            idx = [MI[(y, m)] for m in range(1, 13)]
            if k == "Flagship":
                idx = [i for i in idx if i >= MI[(2026, 2)]]
            if not idx:
                continue
            days = [len(wd[(PLANT1, y, MONTHS[i][1])]) + len(wd[(PLANT2, y, MONTHS[i][1])]) for i in idx]
            total = sum(sold[k][i] for i in idx) * (1.02 if y == 2025 else 1.0)
            for i, dd in zip(idx, days):
                # a level rate over the year's working days, half following the season
                p[i] = total * (0.55 * dd / sum(days) + 0.45 * sold[k][i] / max(1, sum(sold[k][j] for j in idx)))
        pl_, bl_ = [], []
        for i, (y, m) in enumerate(MONTHS):
            pp = int(round(p[i] * PLAN_UP.get((y, m), 1.0)))
            perf = PERF.get((y, m), r.uniform(0.975, 1.01))
            pl_.append(pp)
            bl_.append(int(round(pp * perf)))
        # the stock at the start: enough that it never goes under a small buffer; the flagship's is built in February
        run, low = 0, 0
        for i in range(24):
            run += bl_[i] - sold[k][i]
            low = min(low, run)
        need = -low + (int(sum(sold[k]) * 0.03) if k != "Flagship" else 40)
        if k == "Flagship":
            fi = MI[(2026, 2)]
            pl_[fi] += need
            bl_[fi] += need
            stock0[k] = 0
        else:
            stock0[k] = need
        plan[k], built[k] = pl_, bl_
    rows = []
    sup = {}
    leads = [p for p in w.people if p.function == "Production" and p.level == "Lead"]
    size_w = dict(zip(SIZES, SIZE_W))
    for i, (y, m) in enumerate(MONTHS):
        for k in MODELS:
            if not plan[k][i]:
                continue
            slots = []
            for ln in model_lines(k, y, m):
                pl = LINES[ln]
                for d in wd[(pl, y, m)]:
                    for sh in ("Early", "Late"):
                        if sh == "Late" and ln in ("Line 4", "Line 7") and k != "Flagship" and r.random() < 0.2:
                            continue
                        nsz = pick(r, [1, 2, 3], [8, 32, 60])
                        szs = sorted(r.sample(SIZES, nsz), key=SIZES.index)
                        for s in szs:
                            slots.append([d, pl, ln, sh, s, size_w[s] * r.uniform(0.8, 1.2) / nsz])
            pw = [s[5] for s in slots]
            pa = allocate(plan[k][i], pw)
            ba = allocate(built[k][i], [a * r.uniform(0.85, 1.15) for a in pa])
            rate = DEFECT.get((y, m), r.uniform(2.0, 2.2)) / 100
            dtot = int(round(built[k][i] * rate))
            da = [0] * len(slots)
            room = list(ba)
            for _ in range(dtot):
                j = pick(r, range(len(slots)), [b + 0.01 for b in room]) if sum(room) else 0
                if room[j] > 0:
                    room[j] -= 1
                    da[j] += 1
            for j, s in enumerate(slots):
                d, pl, ln, sh, sz = s[:5]
                key = (pl, sh, ln)
                mid = D(y, m, 15)
                if (key, y, m) not in sup:
                    cand = [p for p in leads if p.site == pl and p.join <= mid and (p.leave is None or p.leave >= mid)]
                    sup[(key, y, m)] = cand[(int(ln[-1]) * 2 + (sh == "Late")) % len(cand)].name
                rows.append(prod_row(r, y, m, d, pl, ln, sh, k, sz, sup[(key, y, m)], pa[j], ba[j], da[j]))
    rows.sort(key=lambda x: (x[0], x[2], x[3] != "Early", x[4], SIZES.index(x[5])))
    head = ["Date", "Plant", "Line", "Shift", "Model", "Frame size", "Supervisor", "Stop reason", "Main defect", "Units planned",
            "Units built", "Units passed first time", "Defects", "Reworked", "Scrapped", "Downtime hours", "Overtime hours",
            "Labour cost (EUR)", "Unit cost (EUR)"]
    return [head] + rows, {"sold": sold, "plan": plan, "built": built, "stock0": stock0}


def prod_row(r, y, m, d, pl, ln, sh, k, sz, sup, planned, built, defects):
    q2 = (y, m) in ((2026, 4), (2026, 5), (2026, 6))
    short = built < planned * 0.9
    if short and q2 and r.random() < 0.8:
        stop, down = "Parts missing", round(r.uniform(0.6, 3.4), 1)
    elif short and r.random() < 0.5:
        stop, down = pick(r, ["Machine", "Staffing", "Quality hold", "Parts missing"], [40, 25, 20, 15]), round(r.uniform(0.3, 2.2), 1)
    elif r.random() < 0.07:
        stop, down = "Changeover", round(r.uniform(0.2, 0.9), 1)
    else:
        stop, down = "None", 0.0
    if defects:
        if q2 or (y, m) == (2026, 7):
            main = pick(r, ["Battery", "Wiring", "Paint", "Frame weld", "Brakes", "Display"], [70, 9, 6, 5, 5, 5])
        else:
            main = pick(r, ["Battery", "Wiring", "Paint", "Frame weld", "Brakes", "Display"], [14, 22, 24, 14, 14, 12])
    else:
        main = "None"
    scrapped = sum(1 for _ in range(defects) if r.random() < 0.08)
    reworked = defects - scrapped
    ot_base = 0.6
    if (y, m) in ((2026, 8), (2026, 9)):
        ot_base = 2.4 if pl == PLANT2 else 1.6
    elif (y, m) == (2026, 7):
        ot_base = 1.4
    overtime = round(max(0.0, r.gauss(ot_base, 0.5)) * (1 if built else 0), 1)
    crew = 3 + built * 0.35
    rate = 15.4 if pl == PLANT1 else 13.6
    labour = money(crew * 7.5 * rate * r.uniform(0.95, 1.05) / 2 + overtime * rate * 1.5)
    material = UNIT_COST[k] * 0.86 * (1.03 if q2 else 1.0) * r.uniform(0.985, 1.015)
    unit = money(material + (labour / built if built else 0))
    return [ymd(d), pl, ln, sh, k, sz, sup, stop, main, planned, built, built - defects, defects, reworked, scrapped, down,
            overtime, labour, unit]


# ---------------------------------------------------------------- 4.4 supplier deliveries
SUPPLIER_KIND = {"Battery": "Cells", "Motor": "Drives", "Frame": "Frameworks", "Drivetrain": "Transmission",
                 "Brakes": "Brake Systems", "Wheels": "Wheels", "Display and electronics": "Electronics", "Lights": "Lighting",
                 "Packaging": "Packaging"}
# group: (suppliers' countries, parts (name, unit price, parts a bicycle needs))
PARTS = {
    "Battery": (["Czechia", "Poland"], [("Battery pack 500 Wh", 362.0, 0.45), ("Battery pack 625 Wh", 418.0, 0.4), ("Battery pack 750 Wh", 497.0, 0.15)]),
    "Motor": (["Germany", "Taiwan", "Japan", "Slovakia"], [("Mid-drive motor 65 Nm", 312.0, 0.6), ("Mid-drive motor 85 Nm", 389.0, 0.4), ("Motor controller", 74.5, 1)]),
    "Frame": (["Taiwan", "Portugal", "Vietnam", "Czechia", "Poland"], [("Aluminium frame", 142.0, 0.8), ("Steel cargo frame", 211.0, 0.2), ("Front fork", 38.6, 1)]),
    "Drivetrain": (["Taiwan", "Japan", "Italy", "Germany", "Portugal"], [("Belt drive kit", 96.0, 0.5), ("Chain and cassette", 41.3, 0.5), ("Hub gear", 188.0, 0.35), ("Crankset", 33.7, 1)]),
    "Brakes": (["Germany", "Taiwan", "Italy", "Spain"], [("Hydraulic disc brake set", 61.2, 1), ("Brake rotors", 13.9, 2), ("Brake pads", 2.85, 4)]),
    "Wheels": (["Portugal", "Taiwan", "Belgium", "Germany", "Poland"], [("Wheel set 28 inch", 118.0, 0.75), ("Wheel set 20 inch", 104.0, 0.25), ("Tyres", 17.4, 2), ("Inner tubes", 2.35, 2)]),
    "Display and electronics": (["Netherlands", "Taiwan", "China", "Germany", "Estonia"], [("Handlebar display", 58.9, 1), ("Wiring loom", 21.7, 1), ("Charger", 31.2, 1), ("Speed sensor", 6.45, 1)]),
    "Lights": (["Germany", "Netherlands", "China", "Czechia"], [("Front light", 22.6, 1), ("Rear light", 9.85, 1), ("Light cable", 1.95, 2)]),
    "Packaging": (["Portugal", "Poland", "Netherlands", "Germany", "Spain", "Czechia"], [("Shipping carton", 7.35, 1), ("Foam inserts", 2.15, 3), ("Pallets", 11.8, 0.12), ("Protective film", 0.62, 4)]),
}
SECOND_BATTERY = D(2026, 7, 1)
LATE_BATTERY = (D(2026, 4, 20), D(2026, 6, 30))
TRANSPORT_DAYS = {"Road": (5, 12), "Sea": (34, 49), "Rail": (19, 27), "Air": (4, 7)}
FAR = {"Taiwan", "Japan", "China", "Vietnam"}


def suppliers(w):
    r = random.Random(SEED + 4)
    out = []
    for g, (countries, parts) in PARTS.items():
        for i, c in enumerate(countries):
            name = w.namer.unique(lambda: "%s %s" % (w.namer.word(), SUPPLIER_KIND[g]))
            mine = parts if g == "Battery" else [p for j, p in enumerate(parts) if (j + i) % len(countries) < 2 or len(parts) <= 2 or j == i % len(parts)]
            out.append({"name": name, "country": c, "group": g, "parts": mine or parts[:1], "share": r.uniform(0.6, 1.4),
                        "since": SECOND_BATTERY if g == "Battery" and i == 1 else START, "late25": r.uniform(0.02, 0.07)})
    return out


def deliveries(w, sups, prod):
    r = random.Random(SEED + 5)
    built = prod["built"]
    buyers = [p for p in w.people if p.function == "Supply chain" and p.team == "Purchasing"]
    rows = []
    for i, (y, m) in enumerate(MONTHS):
        bikes = sum(built[k][i] for k in MODELS)
        for pl, cc in PLANT_CC.items():
            share = 0.6 if pl == PLANT1 else 0.4
            days = [d for d in month_days(y, m) if d.weekday() < 5]
            mid = D(y, m, 15)
            bpool = [p for p in buyers if p.site in (pl, HEAD) and p.join <= mid and (p.leave is None or p.leave >= mid)]
            for g in PARTS:
                group = [s for s in sups if s["group"] == g and s["since"] <= D(y, m, days_in(y, m))]
                if g == "Battery" and len(group) == 2:
                    gw = [0.5, 0.5]
                elif g == "Battery":
                    gw = [1.0]
                else:
                    gw = [s["share"] for s in group]
                for s, sw in zip(group, gw):
                    for part, price, per in s["parts"]:
                        need = bikes * share * per * sw / sum(gw) * r.uniform(0.95, 1.08)
                        trips = r.randint(3, 4) if s["country"] in FAR else r.randint(5, 7) if g == "Battery" else r.randint(4, 6)
                        qs = allocate(int(need), [r.uniform(0.7, 1.3) for _ in range(trips)])
                        for q in qs:
                            if q <= 0:
                                continue
                            d = r.choice(days)
                            rows.append(delivery(r, s, part, price, pl, q, d, bpool))
    rows.sort(key=lambda x: (x[0], x[1], x[4], x[6]))
    for n, x in enumerate(rows):
        x[1] = "DL-%06d" % (n + 1)
    head = ["Delivery date", "Delivery ID", "Supplier", "Supplier country", "Part group", "Part", "Plant", "Buyer", "Transport",
            "On time", "Inspection", "Quantity ordered", "Quantity delivered", "Quantity rejected", "Value (EUR)", "Average days late",
            "Lead time in days", "Unit price (EUR)"]
    return [head] + rows


def delivery(r, s, part, price, pl, q, d, buyers):
    far = s["country"] in FAR
    bad = s["group"] == "Battery" and s["since"] == START and LATE_BATTERY[0] <= d <= LATE_BATTERY[1]
    transport = pick(r, ["Sea", "Rail", "Air"], [70, 22, 8]) if far else pick(r, ["Road", "Rail"], [88, 12])
    if bad and r.random() < 0.3:
        transport = "Air"
    lo, hi = TRANSPORT_DAYS[transport]
    lead = r.randint(lo, hi) + r.randint(3, 9)
    late_p = s["late25"] if d.year == 2025 else s["late25"] + 0.006
    if bad:
        late = r.randint(9, 20)
    elif r.random() < late_p:
        late = pick(r, [1, 2, 3, 4, 6, 9], [30, 25, 18, 12, 9, 6])
    else:
        late = 0
    ordered = q
    delivered = q if r.random() < 0.93 else max(1, int(q * r.uniform(0.85, 0.99)))
    if bad:
        rej_rate = r.uniform(0.045, 0.075)
    else:
        rej_rate = 0.0 if r.random() < 0.55 else r.uniform(0.004, 0.04)
    rejected = int(round(delivered * rej_rate))
    insp = "Rejected" if rejected > delivered * 0.04 else "Passed with remarks" if rejected else "Passed"
    p = money(price * (1.06 if d.year == 2026 and s["group"] == "Battery" else 1.0) * r.uniform(0.985, 1.015))
    return [ymd(d), "", s["name"], s["country"], s["group"], part, pl, r.choice(buyers).name, transport, "No" if late else "Yes",
            insp, ordered, delivered, rejected, money(delivered * p), late, lead + late, p]


# ---------------------------------------------------------------- 4.2 marketing
MK_COUNTRY_W = {"Germany": 1.0, "Netherlands": 0.75, "France": 0.45, "Belgium": 0.32, "Austria": 0.25, "Switzerland": 0.27,
                "Denmark": 0.24, "Sweden": 0.22, "Norway": 0.2, "United Kingdom": 0.33, "Italy": 0.2, "Spain": 0.18,
                "Poland": 0.16, "Portugal": 0.14}
CPM = {"Search": 22.0, "Social": 7.5, "Video": 13.0, "Email": 3.0, "Print": 18.0, "Outdoor": 6.5, "Events": 55.0, "Partners": 12.0}
CTR = {"Search": 0.045, "Social": 0.011, "Video": 0.006, "Email": 0.028, "Print": 0.0016, "Outdoor": 0.0009, "Events": 0.02,
       "Partners": 0.012}
SEASON = [0.6, 0.75, 1.15, 1.3, 1.3, 1.2, 1.1, 1.0, 1.05, 0.8, 0.7, 0.9]


def marketing(w):
    r = random.Random(SEED + 6)
    ag = [w.namer.unique(lambda: "Studio " + w.namer.word()), w.namer.unique(lambda: w.namer.word() + " Media"),
          w.namer.unique(lambda: "%s & %s" % (w.namer.word(), w.namer.word())), w.namer.unique(lambda: w.namer.word() + " Events"),
          w.namer.unique(lambda: w.namer.word() + " Digital"), "In house"]
    all_c = "all"
    fleet_c = [c for c in COUNTRIES if c in FLEET_PER]
    big = ["Germany", "Netherlands", "France", "Belgium", "United Kingdom", "Switzerland"]
    camps = []

    def c(name, typ, ch, model, aud, obj, agency, a, b, where, spend):
        camps.append({"name": name, "type": typ, "channel": ch, "model": model, "aud": aud, "obj": obj, "agency": agency,
                      "a": a, "b": b, "where": where, "spend": spend})
    c("Everyday search", "Always on", "Search", "City", "Commuters", "Orders", ag[4], START, END, all_c, 1500)
    c("Retargeting riders", "Always on", "Social", "City", "Commuters", "Orders", ag[4], START, END, all_c, 650)
    c("Ride the long way", "Always on", "Social", "Touring", "Sport riders", "Awareness", ag[1], START, END, all_c, 700)
    c("Room for the kids", "Always on", "Social", "Cargo", "Families", "Test rides", ag[1], START, END, all_c, 600)
    c("Rider newsletter", "Always on", "Email", "City", "Commuters", "Orders", ag[5], START, END, all_c, 140)
    c("Bike to work programme", "Always on", "Partners", "City", "Employers", "Orders", ag[5], START, END, fleet_c, 520)
    c("Fleet leasing search", "Always on", "Search", "Cargo", "Employers", "Orders", ag[4], START, END, fleet_c, 480)
    c("Rider stories", "Always on", "Video", "Touring", "Sport riders", "Awareness", ag[0], D(2025, 3, 3), D(2026, 10, 31), big, 1200)
    for y in (2025, 2026):
        c("Spring into the saddle %d" % y, "Seasonal", "Outdoor", "City", "Commuters", "Awareness", ag[2], D(y, 3, 3), D(y, 5, 31),
          [x for x in COUNTRIES if x not in NEW][:10], 2600)
        c("Summer on two wheels %d" % y, "Seasonal", "Video", "Touring", "Sport riders", "Test rides", ag[0], D(y, 6, 2), D(y, 8, 31),
          [x for x in COUNTRIES if x not in NEW], 2100)
        c("Back to work %d" % y, "Seasonal", "Search", "City", "Commuters", "Orders", ag[4], D(y, 8, 4), D(y, 9, 28),
          [x for x in COUNTRIES if x not in NEW], 1900)
        c("Cargo family weeks %d" % y, "Seasonal", "Social", "Cargo", "Families", "Test rides", ag[1], D(y, 4, 7), D(y, 6, 29),
          ["Germany", "Netherlands", "Belgium", "Denmark", "France", "Austria", "Switzerland", "Sweden"], 1500)
        c("Winter gift guide %d" % y, "Seasonal", "Email", "City", "Families", "Orders", ag[5], D(y, 11, 17), D(y, 12, 22),
          [x for x in COUNTRIES if x not in NEW], 900)
        c("Season catalogue %d" % y, "Seasonal", "Print", "Touring", "Commuters", "Awareness", ag[2], D(y, 3, 3), D(y, 4, 27),
          big + ["Austria", "Denmark"], 1700)
        c("Dealer demo days %d" % y, "Dealer event", "Events", "Touring", "Commuters", "Test rides", ag[3], D(y, 4, 7), D(y, 9, 22),
          [x for x in COUNTRIES if x not in NEW], 1100)
        c("Autumn trade fair %d" % y, "Trade fair", "Events", "Cargo", "Employers", "Orders", ag[3], D(y, 9, 1), D(y, 9, 14),
          ["Germany", "Netherlands", "France"], 9500)
        c("Spring trade fair %d" % y, "Trade fair", "Events", "Touring", "Commuters", "Test rides", ag[3], D(y, 2, 23), D(y, 3, 8),
          ["Germany", "Netherlands"], 8800)
    for ch, s in (("Video", 3800), ("Social", 2600), ("Outdoor", 3300), ("Search", 2000)):
        c("Flagship launch: %s" % ch.lower(), "Launch", ch, "Flagship", "Sport riders", "Orders" if ch == "Search" else "Awareness",
          ag[0] if ch != "Search" else ag[4], D(2026, 2, 16), D(2026, 4, 26), all_c, s)
    c("Flagship test ride tour", "Launch", "Events", "Flagship", "Sport riders", "Test rides", ag[3], D(2026, 3, 2), D(2026, 6, 21),
      big + ["Austria", "Denmark"], 2400)
    c("Flagship always on", "Always on", "Social", "Flagship", "Sport riders", "Orders", ag[1], D(2026, 5, 4), END, all_c, 800)
    weeks = []
    d = D(2025, 1, 6)
    while d <= END:
        weeks.append(d)
        d += dt.timedelta(days=7)
    rows = []
    for cp in camps:
        where = COUNTRIES if cp["where"] == "all" else cp["where"]
        for wk in weeks:
            if not (cp["a"] - dt.timedelta(days=6) <= wk <= cp["b"]):
                continue
            for cn in where:
                if cn in NEW and wk < D(2026, 2, 2):
                    continue
                rows.append(mk_row(r, cp, wk, cn))
    # the story: March 2026's spend twice March 2025's, test rides three times, 1,900 pre-orders of the flagship, and the
    # second quarter's orders 20% over the same quarter of 2025
    def mon(x):
        return x["wk"].year, x["wk"].month
    m25 = [x for x in rows if mon(x) == (2025, 3)]
    m26 = [x for x in rows if mon(x) == (2026, 3)]
    launch = [x for x in m26 if x["cp"]["type"] == "Launch"]
    other = [x for x in m26 if x["cp"]["type"] != "Launch"]
    k = (2.0 * sum(x["spend"] for x in m25) - sum(x["spend"] for x in other)) / sum(x["spend"] for x in launch)
    for x in launch:
        x["spend"] *= k
        x["imp"] *= k
        x["visits"] *= k
        x["leads"] *= k
    k = (3.0 * sum(x["done"] for x in m25) - sum(x["done"] for x in other)) / sum(x["done"] for x in launch)
    for x in launch:
        x["booked"] *= k
        x["done"] *= k
    for x, n in zip(launch, allocate(1900, [x["spend"] * r.uniform(0.7, 1.3) for x in launch])):
        x["orders"] = n
        x["fixed"] = True
    q = lambda y: [x for x in rows if x["wk"].year == y and x["wk"].month in (4, 5, 6)]
    k = 1.2 * sum(x["orders"] for x in q(2025)) / sum(x["orders"] for x in q(2026))
    for x in q(2026):
        x["orders"] *= k
    out = []
    for x in rows:
        cp = x["cp"]
        imp = int(x["imp"])
        visits = min(int(x["visits"]), imp)
        leads = min(int(x["leads"]), visits)
        booked = int(round(x["booked"]))
        done = min(int(round(x["done"])), booked)
        orders = x["orders"] if x.get("fixed") else int(round(x["orders"]))
        value = 6040 if cp["model"] == "Flagship" else 3180 if cp["model"] == "City" else 3720 if cp["model"] == "Touring" else 4980
        out.append([ymd(x["wk"]), cp["name"], cp["type"], cp["channel"], x["cn"], REGIONS[x["cn"]], cp["model"], cp["aud"],
                    cp["obj"], cp["agency"], money(x["spend"]), imp, visits, leads, booked, done, orders,
                    money(orders * value * x["vf"])])
    out.sort(key=lambda x: (x[0], x[1], COUNTRIES.index(x[4])))
    head = ["Week starting", "Campaign", "Campaign type", "Channel", "Country", "Region", "Model", "Audience", "Objective", "Agency",
            "Spend (EUR)", "Impressions", "Website visits", "Leads", "Test rides booked", "Test rides done", "Orders",
            "Revenue from orders (EUR)"]
    return [head] + out


def mk_row(r, cp, wk, cn):
    ch = cp["channel"]
    season = SEASON[wk.month - 1] if cp["type"] in ("Always on",) else 1.0
    grow = 1.08 if wk.year == 2026 else 1.0
    spend = cp["spend"] * MK_COUNTRY_W[cn] * season * grow * r.uniform(0.75, 1.25)
    imp = spend / CPM[ch] * 1000 * r.uniform(0.85, 1.15)
    visits = imp * CTR[ch] * r.uniform(0.8, 1.2)
    leads = visits * (0.06 if cp["obj"] != "Awareness" else 0.025) * r.uniform(0.8, 1.2)
    booked = leads * (0.32 if cp["obj"] == "Test rides" else 0.12) * r.uniform(0.8, 1.2)
    if ch == "Events":
        booked = spend / 95 * r.uniform(0.8, 1.2)
    done = booked * r.uniform(0.72, 0.9)
    orders = done * 0.21 + visits * (0.0016 if cp["obj"] == "Orders" else 0.0004)
    return {"cp": cp, "wk": wk, "cn": cn, "spend": spend, "imp": imp, "visits": visits, "leads": leads, "booked": booked,
            "done": done, "orders": orders, "vf": r.uniform(0.92, 1.08)}


# ---------------------------------------------------------------- 4.5 service tickets
TICKET_SEASON = [0.74, 0.74, 0.9, 1.0, 1.1, 1.15, 1.2, 1.15, 1.1, 0.95, 0.85, 0.9]
TICKET_UP = {(2026, 5): 1.08, (2026, 6): 1.3, (2026, 7): 1.77, (2026, 8): 1.42, (2026, 9): 1.15}
BATTERY_SHARE = {(2026, 5): 0.2, (2026, 6): 0.3, (2026, 7): 0.48, (2026, 8): 0.36, (2026, 9): 0.2}
RATING = {(2026, 6): 4.3, (2026, 7): 3.9, (2026, 8): 4.1, (2026, 9): 4.4}
ISSUES = {
    "Battery": ["Battery drains faster than the range shown on the display, about half of the usual distance on a full charge",
                "Battery will not charge: the charger light stays green and the pack stays at the same level overnight",
                "Battery pack cuts out on climbs and the motor stops until the bicycle is switched off and on again",
                "Battery pack gets warm while charging and shows an error code after about twenty minutes"],
    "Motor": ["Motor makes a grinding noise under load, mostly when starting from a standstill at traffic lights",
              "Motor assistance comes and goes while riding at a steady speed on a flat road",
              "Motor gives no assistance at all although the display shows the chosen level of support"],
    "Display": ["Display stays dark after switching on, although the lights work and the battery is charged",
                "Display shows the wrong speed compared with a phone, about five kilometres an hour too low",
                "Display buttons do not respond in the cold, the level of support cannot be changed"],
    "Brakes": ["Front brake squeals loudly in the wet and the lever travels further than it used to",
               "Rear brake rubs on the disc after a wheel change, the wheel does not turn freely",
               "Brake lever feels soft and the bicycle needs a longer distance to stop"],
    "Delivery": ["Bicycle arrived later than the date given in the order confirmation, nobody called to say so",
                 "Delivery came with a scratch on the frame and a bent mudguard, photos attached",
                 "Wrong frame size delivered, the order said large and the bicycle is a medium"],
    "Order and invoice": ["Invoice shows a different price from the order confirmation, the discount is missing",
                          "Leasing contract for the employer is missing the frame number, the lease cannot start",
                          "Payment taken twice for the same order, asking for one of the two to be refunded"],
    "Accessories": ["Child seat does not fit the rear rack of this model, the clamp is too narrow",
                    "Frame lock key broke in the lock after a month, the bicycle cannot be unlocked",
                    "Rear rack rattles on cobbles, one of the bolts keeps coming loose"],
    "Other": ["Question about the first service after five hundred kilometres and where it can be done",
              "Asking how to update the bicycle's software through the app at home",
              "Lost the keys and the code card, asking for a replacement set"],
}
ISSUE_W = {"Battery": 14, "Motor": 10, "Display": 8, "Brakes": 11, "Delivery": 13, "Order and invoice": 12, "Accessories": 9,
           "Other": 23}
HARDWARE = ("Battery", "Motor", "Display", "Brakes")
TEAM_OF = {"Battery": "Technical support", "Motor": "Technical support", "Display": "Technical support", "Brakes": "Rider care",
           "Delivery": "Rider care", "Order and invoice": "Orders and billing", "Accessories": "Rider care", "Other": "Rider care"}


def rating_weights(mu):
    """Weights of 1 to 5 stars whose mean is mu (a tilted distribution, found by halving)."""
    lo, hi = -5.0, 5.0
    base = [0.04, 0.05, 0.1, 0.3, 0.51]
    for _ in range(60):
        t = (lo + hi) / 2
        w = [b * math.exp(t * k) for k, b in enumerate(base, 1)]
        mean = sum(k * x for k, x in enumerate(w, 1)) / sum(w)
        lo, hi = (t, hi) if mean < mu else (lo, t)
    return w


def tickets(w, lines):
    r = random.Random(SEED + 7)
    first_sale = {}
    for x in lines:
        if x["line_kind"] == "Bicycle":
            dd = x["date"] + dt.timedelta(days=x["days"])
            if x["model"] not in first_sale or dd < first_sale[x["model"]]:
                first_sale[x["model"]] = dd
    for k in ("City", "Touring", "Cargo"):                         # on the road for years before 2025
        first_sale[k] = D(2021, 3, 1)
    units_by = {}                                                   # bicycles delivered by month, model and country
    for x in lines:
        if x["line_kind"] == "Bicycle":
            k = MI[ymk(x["date"])]
            units_by[(k, x["model"], x["country"])] = units_by.get((k, x["model"], x["country"]), 0) + x["units"]
    rows = []
    dealers_by = {c: [d for d in w.dealers if d["country"] == c] for c in COUNTRIES}
    for i, (y, m) in enumerate(MONTHS):
        n = int(round(1335 * TICKET_SEASON[m - 1] * (1 + 0.011 * i) * TICKET_UP.get((y, m), 1.0)))
        # the bicycles on the road: an older base and what was sold up to the month before
        field = {}
        for (k, mo, cn), u in units_by.items():
            if k < i:
                field[(mo, cn)] = field.get((mo, cn), 0) + u
        for mo in ("City", "Touring", "Cargo"):
            for cn in COUNTRIES:
                if cn not in NEW:
                    field[(mo, cn)] = field.get((mo, cn), 0) + 60000 * MIX25[mo] / 100 * SHARE25[cn] / 100
        days = month_days(y, m)
        dw = [0.35 if d.weekday() == 6 else 0.6 if d.weekday() == 5 else 1.15 if d.weekday() == 0 else 1.0 for d in days]
        bshare = BATTERY_SHARE.get((y, m), 0.14)
        groups = list(ISSUES)
        gw = [ISSUE_W[g] * (1 - bshare) / (1 - 0.14) if g != "Battery" else bshare * 100 for g in groups]
        mu = RATING.get((y, m), 4.5 + r.uniform(-0.04, 0.04))
        rw = rating_weights(mu)
        for _ in range(n):
            d = pick(r, days, dw)
            keys = [k for k in field if k[0] in first_sale and first_sale[k[0]] < d]
            mo, cn = pick(r, keys, [field[k] for k in keys])
            g = pick(r, groups, gw)
            if g == "Battery" and (y, m) in ((2026, 6), (2026, 7), (2026, 8)) and "Flagship" in first_sale and first_sale["Flagship"] < d \
                    and r.random() < 0.15:
                mo = "Flagship"
            rows.append(ticket(r, d, cn, mo, g, dealers_by[cn], rw, (y, m)))
    rows.sort(key=lambda x: (x[0], x[-7]))
    # the warranty cost of July 2026: three times July 2025's
    def wsum(y, m):
        return sum(x[-4] for x in rows if x[0].startswith("%d-%02d" % (y, m)))
    k = 3.0 * wsum(2025, 7) / wsum(2026, 7)
    for x in rows:
        if x[0].startswith("2026-07"):
            x[-4] = money(x[-4] * k)
    for n, x in enumerate(rows):
        x[1] = "TK-%06d" % (n + 1)
        del x[-7]                                       # the sorting key (the hour) is not a column
    head = ["Opened date", "Ticket ID", "Country", "Region", "Channel it came by", "Model", "Issue group", "Issue", "Priority",
            "Under warranty", "Workshop", "Team", "Status", "Opened weekday", "Opened hour band", "Hours to first reply",
            "Days to resolve", "Warranty cost (EUR)", "Parts cost (EUR)", "Customer rating score", "Reopened"]
    return [head] + rows


WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def ticket(r, d, cn, mo, g, dealers, rw, ym):
    peak = ym in ((2026, 7), (2026, 8))
    hour = pick(r, range(7, 23), [2, 6, 9, 9, 8, 7, 8, 8, 7, 6, 5, 4, 4, 3, 2, 1])
    band = "Morning" if hour < 11 else "Midday" if hour < 14 else "Afternoon" if hour < 18 else "Evening"
    via = pick(r, ["Dealer", "Phone", "Email", "Chat", "App"], [30, 25, 20, 15, 10])
    hw = g in HARDWARE
    if hw and (via == "Dealer" or r.random() < 0.6):
        live = [x for x in dealers if x["since"] <= d] or dealers
        shop = pick(r, live, [x["weight"] for x in live])["name"]
    else:
        shop = SERVICE
    warranty = "Yes" if (hw and r.random() < 0.9) or (g == "Accessories" and r.random() < 0.4) else "No"
    prio = pick(r, ["Low", "Normal", "High", "Urgent"], [10, 45, 32, 13] if g == "Battery" else [22, 58, 16, 4])
    end_gap = (END - d).days
    if end_gap < 4 or (end_gap < 12 and r.random() < 0.5):
        status = "Open"
    elif r.random() < 0.03:
        status = "Escalated"
    else:
        status = "Solved"
    reply = round(r.uniform(0.4, 9.5) * (2.4 if peak and ym[1] == 7 else 1.7 if peak else 1.0) * (0.6 if prio == "Urgent" else 1), 1)
    resolve = round((r.uniform(2.5, 9) if hw else r.uniform(0.5, 3.5)) * (1.9 if peak else 1.0), 1)
    if status == "Open":
        resolve = round(min(resolve, end_gap + r.uniform(0.2, 0.9)), 1)
    cost = {"Battery": (390, 640), "Motor": (240, 520), "Display": (85, 210), "Brakes": (38, 125)}.get(g)
    wcost = money(r.uniform(*cost)) if cost and warranty == "Yes" else money(r.uniform(15, 70)) if warranty == "Yes" else 0.0
    pcost = money(r.uniform(*cost) * 0.6) if cost and warranty == "No" else money(r.uniform(12, 95)) if g == "Accessories" else 0.0
    score = pick(r, [1, 2, 3, 4, 5], rw)                # every ticket rated: the reader averages an empty cell as 0
    reopened = 1 if r.random() < (0.09 if peak else 0.04) else 0
    return [ymd(d), "", cn, REGIONS[cn], via, mo, g, r.choice(ISSUES[g]), prio, warranty, shop, TEAM_OF[g], status,
            WEEKDAYS[d.weekday()], band, hour, reply, resolve, wcost, pcost, score, reopened]


# ---------------------------------------------------------------- 4.6 and 4.7 people
def age_band(age):
    # written "25-34" and "55+": the reader of a file of any shape takes "25 to 34" or "Under 25" for a number (it drops letters)
    return "18-24" if age < 25 else "25-34" if age < 35 else "35-44" if age < 45 else "45-54" if age < 55 else "55+"


def salary_on(p, y, m):
    return p.salary * (1.031 if (y, m) >= (2026, 4) else 1.0)


def people_rows(w):
    head = ["Join date", "Person ID", "Name", "Site", "Country", "Function", "Team", "Role", "Level", "Contract", "Working time",
            "Gender", "Age band", "Manager", "Status", "Leave reason", "Yearly salary (EUR)", "Tenure in years (average)", "Leave date"]
    rows = [head]
    for p in w.people:
        until = p.leave or END
        last = ymk(until)
        rows.append([ymd(p.join), p.pid, p.name, p.site, p.country, p.function, p.team, p.role, p.level, p.contract, p.wtime,
                     p.gender, age_band(until.year - p.born), p.manager or None, "Left" if p.leave else "Active",
                     p.reason or None, int(round(salary_on(p, *last))), round((until - p.join).days / 365.25, 1),
                     ymd(p.leave) if p.leave else None])
    return rows


def people_months(w):
    r = random.Random(SEED + 8)
    head = ["Month", "Person ID", "Site", "Country", "Function", "Team", "Level", "Contract", "Gender", "Age band", "Headcount",
            "Joined", "Left", "Training hours", "Sick days", "Overtime hours", "Salary cost (EUR)", "Engagement score"]
    rows = [head]
    for (y, m) in MONTHS:
        a, b = D(y, m, 1), D(y, m, days_in(y, m))
        for p in w.people:
            if p.join > b or (p.leave is not None and p.leave < a):
                continue
            s, e = max(a, p.join), min(b, p.leave or b)
            frac = ((e - s).days + 1) / days_in(y, m)
            joined = 1 if a <= p.join <= b else 0
            left = 1 if p.leave is not None and a <= p.leave <= b else 0
            train = round(r.choice([0, 0, 0, 2, 4, 8]) * frac + (r.choice([16, 24, 32]) if joined else 0), 1)
            sick = r.choice([0] * 7 + [1, 1, 2, 3, 5]) if m in (1, 2, 3, 11, 12) else r.choice([0] * 10 + [1, 2, 3])
            sick = min(sick, int(frac * 21))
            ot = 0.0
            if p.function == "Production" and p.level != "Director":
                base = 3.0
                if (y, m) in ((2026, 8), (2026, 9)):
                    base = 14.0 if p.site == PLANT2 else 9.0
                elif (y, m) == (2026, 7):
                    base = 8.0
                ot = round(max(0.0, r.gauss(base, 2.5)) * frac, 1)
            elif p.function in ("Customer service",) and (y, m) in ((2026, 7), (2026, 8)):
                ot = round(max(0.0, r.gauss(10, 3)) * frac, 1)
            cost = money(salary_on(p, y, m) / 12 * frac)
            # a monthly pulse, given by everyone (the reader averages an empty cell as 0): about 7.1 in 2025, rising to 7.4 by
            # December 2026, with a dip to about 6.6 at Plant 2 and in customer service from June to August 2026
            if y == 2025:
                mu = 7.1
            elif m in (6, 7, 8) and (p.site == PLANT2 or p.function == "Customer service"):
                mu = 6.6
            else:
                mu = 7.1 + 0.3 * (m - 1) / 11
            eng = max(1, min(10, int(round(r.gauss(mu, 1.25)))))
            rows.append([ "%d-%02d" % (y, m), p.pid, p.site, p.country, p.function, p.team, p.level, p.contract, p.gender,
                         age_band(y - p.born), 1, joined, left, train, sick, ot, cost, eng])
    return rows


# ---------------------------------------------------------------- 4.8 finance
def finance(w, sales_lines, mk_rows, tk_rows, pm_rows, prod):
    r = random.Random(SEED + 9)
    actual = {}                                                   # (month i, department, site, group, account) -> euros

    def add(i, dep, site, grp, acc, v):
        k = (i, dep, site, grp, acc)
        actual[k] = actual.get(k, 0.0) + v
    acct = {"Dealer": "Dealer sales", "Online": "Online sales", "Fleet": "Fleet sales"}
    for x in sales_lines:
        i = MI[ymk(x["date"])]
        if x["channel"] == "Showroom":
            add(i, "Sales", x["dealer"], "Revenue", "Showroom sales", x["rev"])
        else:
            add(i, "Sales", HEAD, "Revenue", acct[x["channel"]], x["rev"])
    # cost of goods: the sales' cost of goods of the month, split over the plants by what each built
    cogs = [0.0] * 24
    for x in sales_lines:
        cogs[MI[ymk(x["date"])]] += x["cost"]
    pb = {}
    for row in prod:
        i = MI[(int(row[0][:4]), int(row[0][5:7]))]
        pb[(i, row[1])] = pb.get((i, row[1]), 0) + row[10]
    for i in range(24):
        a, b = pb.get((i, PLANT1), 0), pb.get((i, PLANT2), 0)
        for site, share in ((PLANT1, a / (a + b)), (PLANT2, b / (a + b))):
            for acc, f in (("Parts and materials", 0.78), ("Assembly labour", 0.12), ("Inbound freight", 0.04), ("Plant overheads", 0.06)):
                add(i, "Production", site, "Cost of goods", acc, cogs[i] * share * f)
    # marketing: the campaigns' spend, by kind of channel
    mk_acc = {"Search": "Online media", "Social": "Online media", "Video": "Online media", "Email": "Online media",
              "Print": "Print and outdoor", "Outdoor": "Print and outdoor", "Events": "Events and fairs", "Partners": "Partner programmes"}
    for row in mk_rows:
        add(MI[(int(row[0][:4]), int(row[0][5:7]))], "Marketing", HEAD, "Marketing", mk_acc[row[3]], row[10])
    # warranty: the tickets' warranty cost
    for row in tk_rows:
        add(MI[(int(row[0][:4]), int(row[0][5:7]))], "Customer service", SERVICE, "Warranty", "Warranty claims", row[17])
    # people: the salary cost of the people-by-month file, by function and site; social charges; training; recruitment
    for row in pm_rows:
        i = MI[(int(row[0][:4]), int(row[0][5:7]))]
        add(i, row[4], row[2], "People", "Salaries", row[16])
        add(i, row[4], row[2], "People", "Social charges", row[16] * (0.19 if row[3] in ("Netherlands", "Germany") else 0.23))
        if row[11]:
            add(i, row[4], HEAD if row[4] not in ("Production",) else row[2], "People", "Recruitment", r.uniform(900, 4200))
    for i, (y, m) in enumerate(MONTHS):
        rev = sum(v for k, v in actual.items() if k[0] == i and k[3] == "Revenue")
        for site in (PLANT1, PLANT2, SERVICE):
            sh = 0.42 if site == PLANT1 else 0.33 if site == PLANT2 else 0.25
            for acc, f in (("Outbound freight", 0.021), ("Warehousing", 0.009), ("Customs and duties", 0.003)):
                add(i, "Supply chain", site, "Logistics", acc, rev * f * sh * r.uniform(0.9, 1.1))
        add(i, "Customer service", SERVICE, "Warranty", "Goodwill", r.uniform(9000, 21000) * (2.2 if (y, m) in ((2026, 7), (2026, 8)) else 1))
        for acc, base in (("Prototypes", 145000), ("Testing and certification", 98000), ("Tooling", 121000), ("Design services", 64000)):
            boost = 1.6 if (2025, 9) <= (y, m) <= (2026, 2) else 1.0
            add(i, "Engineering and design", HEAD, "Research and development", acc, base * boost * r.uniform(0.7, 1.3))
        sites = sorted({k[2] for k in actual if k[0] == i and k[3] == "People" and k[4] == "Salaries"})
        for site in sites:
            dep = "Sales" if site.startswith(("Showroom", "Sales office")) else "Production" if site in (PLANT1, PLANT2) \
                else "Customer service" if site == SERVICE else "Finance"
            size = 1.0 if site == HEAD else 0.9 if site in (PLANT1, PLANT2) else 0.35 if site == SERVICE else 0.08
            add(i, dep, site, "Administration", "Rent and facilities", 118000 * size * r.uniform(0.95, 1.05))
            add(i, dep, site, "Administration", "Travel and other", 26000 * size * r.uniform(0.6, 1.4))
        add(i, "IT", HEAD, "Administration", "Software and licences", r.uniform(88000, 104000))
        add(i, "Finance", HEAD, "Administration", "Insurance and fees", r.uniform(41000, 52000))
    keys = sorted(actual, key=lambda k: (k[0], ["Revenue", "Cost of goods", "Marketing", "People", "Logistics", "Warranty",
                                                  "Research and development", "Administration"].index(k[3]), k[1], k[2], k[4]))
    rows = []
    rev_budget = {(2026, 4): 1.13, (2026, 5): 1.18, (2026, 6): 1.16}
    for k in keys:
        i, dep, site, grp, acc = k
        y, m = MONTHS[i]
        a = money(actual[k])
        if grp == "Revenue":
            b = a * (rev_budget.get((y, m), 1.0) if y == 2026 else 1.0) * r.uniform(0.95, 1.05)
        else:
            b = a * r.uniform(0.93, 1.06)
        f = a * r.uniform(0.97, 1.03)
        prev = actual.get((i - 12, dep, site, grp, acc)) if i >= 12 else a / r.uniform(1.08, 1.22)
        rows.append(["%d-%02d" % (y, m), dep, site, grp, acc, "Income" if grp == "Revenue" else "Cost",
                     "%d Q%d" % (y, (m - 1) // 3 + 1), money(b), a, money(f), money(prev) if prev is not None else 0.0])
    # the revenue budget of 2026 is the plan of 150 million the other files and the deck name (the owner, 16 December 2026: "150 m
    # everywhere"): each line's budget scaled by one factor, each month's share kept, the last line taking the rounding
    plan = [x for x in rows if x[3] == "Revenue" and x[0].startswith("2026")]
    k = PLAN_2026 / sum(x[7] for x in plan)
    for x in plan:
        x[7] = money(x[7] * k)
    plan[-1][7] = money(plan[-1][7] + PLAN_2026 - sum(x[7] for x in plan))
    # "Quarter of the year" and "Twelve months earlier": the requirement's "Quarter" and "Last year" under names the reader of a
    # file of any shape reads as meant ("2025 Q1" alone reads as the number 20251; "year" in a name marks a column that names)
    head = ["Month", "Department", "Site", "Account group", "Account", "Kind", "Quarter of the year", "Budget (EUR)", "Actual (EUR)",
            "Forecast (EUR)", "Twelve months earlier (EUR)"]
    return [head] + rows


# ---------------------------------------------------------------- writing it all
FILES = ["sales-orders", "marketing", "production", "supplier-deliveries", "service-tickets", "people", "people-by-month", "finance"]
SHEETS = {"sales-orders": "Sales orders", "marketing": "Marketing", "production": "Production",
          "supplier-deliveries": "Supplier deliveries", "service-tickets": "Service tickets", "people": "People",
          "people-by-month": "People by month", "finance": "Finance"}


def build():
    w = World()
    lines = sales(w)
    out = {"sales-orders": sales_rows(lines)}
    prod, stock = production(w, lines)
    out["production"] = prod
    sups = suppliers(w)
    out["supplier-deliveries"] = deliveries(w, sups, stock)
    out["marketing"] = marketing(w)
    out["service-tickets"] = tickets(w, lines)
    out["people"] = people_rows(w)
    out["people-by-month"] = people_months(w)
    out["finance"] = finance(w, lines, out["marketing"][1:], out["service-tickets"][1:], out["people-by-month"][1:], prod[1:])
    return out, stock


def main(argv=None):
    ap = argparse.ArgumentParser(description="Write the fictional company's eight spreadsheets.")
    ap.add_argument("--out", default=str(OUT), help="the folder to write into (default sample/brenvo/files/)")
    ap.add_argument("--check", action="store_true", help="read the written files back and print the story and the agreements")
    a = ap.parse_args(argv)
    out = Path(a.out).resolve()
    if a.check:
        return check(out)
    files, stock = build()
    out.mkdir(parents=True, exist_ok=True)
    for name in FILES:
        (out / (name + ".xlsx")).write_bytes(workbook([(SHEETS[name], files[name])]))
    for name in FILES:
        print("%-22s %7d rows  %6.2f MB" % (name + ".xlsx", len(files[name]) - 1, (out / (name + ".xlsx")).stat().st_size / 1048576))
    print("stock at the start of 2025 (bicycles): " + ", ".join("%s %d" % (k, stock["stock0"][k]) for k in MODELS))


# ---------------------------------------------------------------- the check: the story and the agreements, from the files
def read_xlsx(path):
    """The rows of the one sheet of a workbook this script wrote (inline strings and numbers)."""
    z = zipfile.ZipFile(str(path))
    xml = z.read("xl/worksheets/sheet1.xml").decode("utf-8")
    cell = re.compile(r'<c r="([A-Z]+)\d+"(?: t="(\w+)")?>(?:<v>([^<]*)</v>|<is><t xml:space="preserve">([^<]*)</t></is>)</c>')
    rows = []
    for rx in re.finditer(r"<row r=\"\d+\">(.*?)</row>", xml):
        row = {}
        for m in cell.finditer(rx.group(1)):
            col = 0
            for ch in m.group(1):
                col = col * 26 + ord(ch) - 64
            if m.group(4) is not None:
                row[col - 1] = m.group(4).replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
            else:
                v = m.group(3)
                row[col - 1] = float(v) if ("." in v or "e" in v.lower()) else int(v)
        rows.append(row)
    head = [rows[0][i] for i in range(len(rows[0]))]
    return [{h: r.get(i) for i, h in enumerate(head)} for r in rows[1:]]


def check(out):
    f = {n: read_xlsx(out / (n + ".xlsx")) for n in FILES}
    bad = []
    table = []

    def row(what, want, got, tol=2.0, unit="%"):
        if unit == "x":
            tol = want * 0.02
        ok = want is None or abs(got - want) <= tol
        if not ok:
            bad.append(what)
        fmt = "%.2f%s" if unit == "x" else "%.1f%s"
        table.append((what, "-" if want is None else (fmt % (want, unit)), fmt % (got, unit), "ok" if ok else "FAIL"))

    def q(s):
        y, m = int(s[:4]), int(s[5:7])
        return y, (m - 1) // 3 + 1

    so = f["sales-orders"]
    rev = {}
    for x in so:
        k = q(x["Order date"])
        rev[k] = rev.get(k, 0) + x["Revenue (EUR)"]
    for qq, want in ((1, 12), (2, 3), (3, 24), (4, 31)):
        row("Revenue Q%d 2026 on Q%d 2025 (%.1f m against %.1f m)" % (qq, qq, rev[(2026, qq)] / 1e6, rev[(2025, qq)] / 1e6), want,
            (rev[(2026, qq)] / rev[(2025, qq)] - 1) * 100)
    y25 = sum(v for k, v in rev.items() if k[0] == 2025)
    y26 = sum(v for k, v in rev.items() if k[0] == 2026)
    row("Revenue 2025, million EUR (about 127)", 127, y25 / 1e6, 127 * 0.1, " m")
    row("Revenue 2026, million EUR (about 150)", 150, y26 / 1e6, 150 * 0.1, " m")
    row("Revenue 2026 on 2025", 18, (y26 / y25 - 1) * 100)
    mrev = {}
    for x in so:
        mrev[x["Order date"][:7]] = mrev.get(x["Order date"][:7], 0) + x["Revenue (EUR)"]
    best = max((k for k in mrev if k.startswith("2026")), key=lambda k: mrev[k])
    table.append(("Best sales month of 2026", "2026-09", best, "ok" if best == "2026-09" else "FAIL"))
    if best != "2026-09":
        bad.append("best month")
    bikes = {y: sum(x["Units"] for x in so if x["Product line"] == "Bicycle" and x["Order date"].startswith(str(y))) for y in (2025, 2026)}
    row("Bicycles sold 2025 (about 37,000; within 10%)", 37000, bikes[2025], 3700, "")
    row("Bicycles sold 2026 (about 42,000; within 10%)", 42000, bikes[2026], 4200, "")
    acc = sum(x["Revenue (EUR)"] for x in so if x["Product line"] == "Accessory") / (y25 + y26) * 100
    row("Accessories, share of revenue", 8, acc)
    gp = {y: sum(x["Gross profit (EUR)"] for x in so if x["Order date"].startswith(str(y))) for y in (2025, 2026)}
    row("Gross profit share 2025", 35, gp[2025] / y25 * 100)
    row("Gross profit share 2026", 34, gp[2026] / y26 * 100)
    ch25 = {}
    for x in so:
        if x["Order date"].startswith("2025"):
            ch25[x["Channel"]] = ch25.get(x["Channel"], 0) + x["Revenue (EUR)"]
    row("Dealers, share of revenue 2025", 62, ch25["Dealer"] / y25 * 100)
    row("Online, share of revenue 2025", 22, ch25["Online"] / y25 * 100)
    q4 = [x for x in so if q(x["Order date"]) == (2026, 4)]
    q4r = sum(x["Revenue (EUR)"] for x in q4)
    row("Online, share of revenue Q4 2026", 31, sum(x["Revenue (EUR)"] for x in q4 if x["Channel"] == "Online") / q4r * 100)
    b4 = [x for x in q4 if x["Product line"] == "Bicycle"]
    row("Flagship, share of bicycle revenue Q4 2026", 33.3, sum(x["Revenue (EUR)"] for x in b4 if x["Product"] == "Flagship")
        / sum(x["Revenue (EUR)"] for x in b4) * 100)
    row("Poland and Portugal, share of revenue Q4 2026", 4, sum(x["Revenue (EUR)"] for x in q4 if x["Country"] in NEW) / q4r * 100)
    row("Germany and the Netherlands, share of revenue (two years)", 50,
        sum(x["Revenue (EUR)"] for x in so if x["Country"] in ("Germany", "Netherlands")) / (y25 + y26) * 100, 3)
    dd = {}
    for x in so:
        k = q(x["Order date"])
        a = dd.setdefault(k, [0, 0])
        a[0] += x["Days to deliver"]
        a[1] += 1
    row("Days to deliver, Q2 2025 (average of the lines)", 9, dd[(2025, 2)][0] / dd[(2025, 2)][1], 2, " d")
    row("Days to deliver, Q2 2026", 24, dd[(2026, 2)][0] / dd[(2026, 2)][1], 2, " d")
    mk = f["marketing"]

    def msum(col, pre, test=lambda x: True):
        return sum(x[col] for x in mk if x["Week starting"].startswith(pre) and test(x))
    row("Marketing spend, March 2026 against March 2025 (times)", 2.0, msum("Spend (EUR)", "2026-03") / msum("Spend (EUR)", "2025-03"), 0.02, "x")
    row("Test rides done, March 2026 against March 2025 (times)", 3.0, msum("Test rides done", "2026-03") / msum("Test rides done", "2025-03"), 0.02, "x")
    row("Pre-orders of the flagship (launch campaigns' orders, March 2026)", 1900, msum("Orders", "2026-03", lambda x: x["Campaign type"] == "Launch"), 0, "")
    oq = lambda y: sum(msum("Orders", "%d-%02d" % (y, m)) for m in (4, 5, 6))
    row("Orders (marketing file), Q2 2026 on Q2 2025", 20, (oq(2026) / oq(2025) - 1) * 100)
    pr = f["production"]

    def psum(col, pre):
        return sum(x[col] for x in pr if x["Date"].startswith(pre))
    row("Output against plan, May 2026", 78, psum("Units built", "2026-05") / psum("Units planned", "2026-05") * 100)
    row("Output against plan, August 2026", 100, psum("Units built", "2026-08") / psum("Units planned", "2026-08") * 100)
    row("Output against plan, September 2026 (above)", 104, psum("Units built", "2026-09") / psum("Units planned", "2026-09") * 100, 3)
    for y in (2025, 2026):
        for qq in (1, 2, 3, 4):
            ms = ["%d-%02d" % (y, m) for m in range(qq * 3 - 2, qq * 3 + 1)]
            d_ = sum(psum("Defects", s) for s in ms)
            b_ = sum(psum("Units built", s) for s in ms)
            want = {(2026, 2): 5.8, (2026, 4): 1.7}.get((y, qq), 2.1 if y == 2025 or qq == 1 else None)
            row("Defect rate %d Q%d" % (y, qq), want, d_ / b_ * 100, 0.3 if want is not None else 2)
    tk = f["service-tickets"]
    tm = {}
    for x in tk:
        a = tm.setdefault(x["Opened date"][:7], {"n": 0, "bat": 0, "w": 0.0, "rs": 0, "rn": 0})
        a["n"] += 1
        a["bat"] += x["Issue group"] == "Battery"
        a["w"] += x["Warranty cost (EUR)"]
        if x["Customer rating score"] is not None:
            a["rs"] += x["Customer rating score"]
            a["rn"] += 1
    for k in ("2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10"):
        table.append(("Tickets %s (battery share; rating)" % k, "", "%d (%.0f%%; %.2f)" % (tm[k]["n"], tm[k]["bat"] / tm[k]["n"] * 100,
                                                                                        tm[k]["rs"] / tm[k]["rn"]), ""))
    row("Tickets July 2026 against July 2025 (times)", 2.0, tm["2026-07"]["n"] / tm["2025-07"]["n"], 0.1, "x")
    peak = max((k for k in tm if k.startswith("2026")), key=lambda k: tm[k]["n"])
    table.append(("Ticket peak month of 2026", "2026-07", peak, "ok" if peak == "2026-07" else "FAIL"))
    if peak != "2026-07":
        bad.append("ticket peak")
    row("Battery share of tickets, July 2026", 50, tm["2026-07"]["bat"] / tm["2026-07"]["n"] * 100)
    row("Warranty cost July 2026 against July 2025 (times)", 3.0, tm["2026-07"]["w"] / tm["2025-07"]["w"], 0.05, "x")
    r25 = sum(tm[k]["rs"] for k in tm if k.startswith("2025")) / sum(tm[k]["rn"] for k in tm if k.startswith("2025"))
    row("Rating 2025 (average of the given ratings)", 4.5, r25, 0.05, "")
    row("Rating July 2026", 3.9, tm["2026-07"]["rs"] / tm["2026-07"]["rn"], 0.05, "")
    row("Rating September 2026", 4.4, tm["2026-09"]["rs"] / tm["2026-09"]["rn"], 0.05, "")
    pm = f["people-by-month"]
    hc = {}
    for x in pm:
        a = hc.setdefault(x["Month"], [0, 0, 0])
        a[0] += x["Headcount"]
        a[1] += x["Joined"]
        a[2] += x["Left"]
    for y, want in ((2025, 16), (2026, 12)):
        avg = sum(hc["%d-%02d" % (y, m)][0] for m in range(1, 13)) / 12
        left = sum(hc["%d-%02d" % (y, m)][2] for m in range(1, 13))
        row("Attrition %d (%d leavers, average headcount %.0f)" % (y, left, avg), want, left / avg * 100)
    eg = {}
    for x in pm:
        dip = x["Site"] == PLANT2 or x["Function"] == "Customer service"
        for key in (x["Month"][:4], x["Month"] + (" dip" if dip else " other"), x["Month"]):
            a_ = eg.setdefault(key, [0, 0])
            a_[0] += x["Engagement score"]
            a_[1] += 1
    summer = [eg["2026-%02d dip" % m] for m in (6, 7, 8)]
    row("Engagement 2025 (every person, every month)", 7.1, eg["2025"][0] / eg["2025"][1], 0.1, "")
    row("Engagement June to August 2026, Plant 2 and customer service", 6.6, sum(a_[0] for a_ in summer) / sum(a_[1] for a_ in summer), 0.1, "")
    row("Engagement December 2026", 7.4, eg["2026-12"][0] / eg["2026-12"][1], 0.1, "")
    blank = sum(1 for x in pm if x["Engagement score"] is None) + sum(1 for x in tk if x["Customer rating score"] is None)
    row("Empty cells in an averaged figure (rating, engagement)", 0, blank, 0, "")
    row("Headcount January 2025 (about 1,050)", 1050, hc["2025-01"][0], 50, "")
    row("Headcount December 2026 (about 1,200)", 1200, hc["2026-12"][0], 60, "")
    p2 = sum(1 for x in f["people"] if x["Site"] == PLANT2 and x["Join date"][:7] in ("2026-07", "2026-08"))
    row("Joiners at Plant 2 in July and August 2026 (85 hired; replacements included)", 85, p2, 15, "")
    sd = f["supplier-deliveries"]
    for y, want in ((2025, 95), (2026, 93)):
        s_ = [x for x in sd if x["Delivery date"].startswith(str(y))]
        row("Suppliers on time %d" % y, want, sum(1 for x in s_ if x["On time"] == "Yes") / len(s_) * 100)
    bat = [x for x in sd if x["Part group"] == "Battery" and "2026-04-20" <= x["Delivery date"] <= "2026-06-30"
           and x["Supplier"] == min(s["Supplier"] for s in sd if s["Part group"] == "Battery" and s["Delivery date"] < "2026-07")]
    if bat:
        row("First battery supplier, late April to June 2026: share rejected", 6,
            sum(x["Quantity rejected"] for x in bat) / sum(x["Quantity delivered"] for x in bat) * 100, 1)
        table.append(("  its days late in that time (lowest to highest)", "9 to 20",
                      "%d to %d" % (min(x["Average days late"] for x in bat), max(x["Average days late"] for x in bat)), ""))
    fn = f["finance"]
    q2b = sum(x["Budget (EUR)"] for x in fn if x["Account group"] == "Revenue" and x["Quarter of the year"] == "2026 Q2")
    q2a = sum(x["Actual (EUR)"] for x in fn if x["Account group"] == "Revenue" and x["Quarter of the year"] == "2026 Q2")
    row("Revenue Q2 2026, actual against budget (under 100)", None, q2a / q2b * 100)
    row("Revenue budget 2026, million euros (the plan)", PLAN_2026 / 1e6,
        sum(x["Budget (EUR)"] for x in fn if x["Account group"] == "Revenue" and x["Month"].startswith("2026")) / 1e6, 0.001, " m")
    w_ = width = max(len(t[0]) for t in table)
    print("\nTHE STORY (section 3), from the files")
    print("%-*s  %12s  %20s" % (width, "", "required", "measured"))
    for t in table:
        print("%-*s  %12s  %20s  %s" % (w_, t[0], t[1], t[2], t[3]))
    # ---- the agreements
    print("\nTHE AGREEMENTS")
    fr = {}
    for x in fn:
        if x["Account group"] == "Revenue":
            fr[x["Month"]] = fr.get(x["Month"], 0) + x["Actual (EUR)"]
    worst = max(abs(fr[k] - mrev[k]) for k in mrev)
    print("finance revenue against the sum of the month's order lines: 24 months, largest gap %.2f EUR" % worst)
    if worst > 1:
        bad.append("finance against sales")
    for grp, src, col, dcol in (("Marketing", mk, "Spend (EUR)", "Week starting"), ("Warranty", tk, "Warranty cost (EUR)", "Opened date")):
        a_ = {}
        for x in src:
            a_[x[dcol][:7]] = a_.get(x[dcol][:7], 0) + x[col]
        b_ = {}
        for x in fn:
            if x["Account group"] == grp and x["Account"] != "Goodwill":
                b_[x["Month"]] = b_.get(x["Month"], 0) + x["Actual (EUR)"]
        g = max(abs(a_[k] - b_.get(k, 0)) for k in a_)
        print("finance %s against the %s file: largest gap %.2f EUR" % (grp.lower(), "marketing" if grp == "Marketing" else "tickets", g))
        if g > 1:
            bad.append(grp)
    pe = f["people"]
    gap = 0
    for (y, m) in MONTHS:
        a, b = "%d-%02d-01" % (y, m), "%d-%02d-%02d" % (y, m, days_in(y, m))
        n = sum(1 for x in pe if x["Join date"] <= b and (x["Leave date"] is None or x["Leave date"] >= a))
        j = sum(1 for x in pe if a <= x["Join date"] <= b)
        l_ = sum(1 for x in pe if x["Leave date"] is not None and a <= x["Leave date"] <= b)
        gap += abs(n - hc[a[:7]][0]) + abs(j - hc[a[:7]][1]) + abs(l_ - hc[a[:7]][2])
    print("headcount, joiners and leavers by month (people-by-month) against the people list's dates: %d differences in 24 months" % gap)
    if gap:
        bad.append("headcount")
    sold, built = {}, {}
    for x in so:
        if x["Product line"] == "Bicycle":
            k = (x["Order date"][:7], x["Product"])
            sold[k] = sold.get(k, 0) + x["Units"]
    for x in pr:
        k = (x["Date"][:7], x["Model"])
        built[k] = built.get(k, 0) + x["Units built"]
    # the stock at the start of 2025 is the script's (the files hold no stock): each model's, as the generator printed it
    _, st = build_stock_only()
    print("bicycles: built = sold + change in stock, by month (all models), and the lowest stock of each model")
    print("  month     built    sold   stock at the end")
    stock = dict(st)
    low = {k: (stock[k], "start") for k in MODELS}
    for (y, m) in MONTHS:
        mm = "%d-%02d" % (y, m)
        for k in MODELS:
            stock[k] += built.get((mm, k), 0) - sold.get((mm, k), 0)
            if stock[k] < low[k][0]:
                low[k] = (stock[k], mm)
        print("  %s  %6d  %6d  %8d" % (mm, sum(built.get((mm, k), 0) for k in MODELS), sum(sold.get((mm, k), 0) for k in MODELS),
                                       sum(stock.values())))
    print("  lowest stock: " + ", ".join("%s %d (%s)" % (k, low[k][0], low[k][1]) for k in MODELS))
    if any(low[k][0] < 0 for k in MODELS):
        bad.append("stock")
    ok_t = all(x["Model"] != "Flagship" or x["Opened date"] > "2026-03-09" for x in tk)
    print("every ticket names a model delivered before the ticket's date: %s (first flagship ticket %s)"
          % ("yes" if ok_t else "NO", min(x["Opened date"] for x in tk if x["Model"] == "Flagship")))
    if not ok_t:
        bad.append("tickets' model")
    names = {x["Name"] for x in pe}
    for col, src in (("Salesperson", so), ("Supervisor", pr), ("Buyer", sd)):
        miss = {x[col] for x in src} - names
        print("every %s is a person of the people list: %s" % (col, "yes" if not miss else "NO: %d" % len(miss)))
        if miss:
            bad.append(col)
    dl = {x["Dealer"] for x in so if x["Channel"] == "Dealer"}
    ws = {x["Workshop"] for x in tk} - {SERVICE}
    print("every workshop of a ticket is a dealer of the sales file: %s (%d dealers sell)" % ("yes" if ws <= dl else "NO", len(dl)))
    print("\n" + ("all within the requirement" if not bad else "OUTSIDE THE REQUIREMENT: " + ", ".join(bad)))
    return 1 if bad else 0


def build_stock_only():
    w = World()
    st = production(w, sales(w))[1]["stock0"]
    return st, st


if __name__ == "__main__":
    sys.exit(main())
