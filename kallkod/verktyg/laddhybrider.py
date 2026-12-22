#!/usr/bin/env python3
"""Officiell förbrukning och elräckvidd för laddhybrider, per motor och årsmodell.

    python3 verktyg/laddhybrider.py                     # visa värdena för alla laddhybridmotorer
    python3 verktyg/laddhybrider.py volvo-xc60 --skriv  # skriv in dem i data/modeller/<märke>.js

Värdena kommer från det nederländska fordonsregistrets öppna data (RDW, opendata.rdw.nl, fri licens CC0). Typgodkännandena är gemensamma för
hela EU, så samma bil har samma värden i Sverige. Förbrukningen med tomt batteri (cs) finns inte i RDW. Den tas ur de svenska annonsernas
registeruppgifter (AutoUncle, sidorna i registervarden.SIDOR) när minst 5 bilar har den, annars räknas den ut ur det officiella
viktade värdet och elräckvidden med EU:s viktningsformel. För Volvo till och med årsmodell 2021 är räckvidden i RDW längre än den som
viktningen bygger på (c, cs och räckvidden går inte ihop), så där räknas elräckvidden ut ur c och cs.

Vad som skrivs: c, e, elr, cs (och g, CO2 i g/km) för nyaste årsmodellen och tid:[[till och med årsmodell, c, e, elr, cs], ...] för
äldre årsmodeller, se data/LÄSMIG.md. Till och med 2025 gäller viktning med 800 km, från 2026 med 2 200 km (förordning 2023/443).
"""
import argparse
import collections
import contextlib
import hashlib
import io
import json
import math
import os
import re
import statistics
import subprocess
import sys
import time
import urllib.parse
from concurrent.futures import ThreadPoolExecutor

import _data
import marknad
import registervarden

HAR = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HAR, "..", ".cache", "rdw")
C = [26.25, -38.94, -631.05, 5964.83, -25095, 60380.2, -87517, 75513.8, -35749, 7154.94]


def uf(km, dn):
    x = min(1, km / dn)
    return 1 - math.exp(-sum(c * x ** (i + 1) for i, c in enumerate(C)))


def uf_inv(u, dn):
    lo, hi = 0, dn / 2
    for _ in range(50):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if uf(m, dn) < u else (lo, m)
    return lo


V, M, L = "VOLKSWAGEN", "MERCEDES-BENZ", "LAND ROVER"
# sökning i RDW: nyckel → (märke, mönster i handelsbenaming, första och sista registreringsår)
RDW = {
    "audi-q3": ("AUDI", ["Q3%"], 2020, 2026), "audi-q5": ("AUDI", ["Q5%"], 2019, 2026), "audi-a6-avant": ("AUDI", ["A6%"], 2019, 2026),
    "audi-a3": ("AUDI", ["A3%"], 2020, 2026), "audi-q7": ("AUDI", ["Q7%"], 2019, 2026), "audi-a7": ("AUDI", ["A7%"], 2019, 2025),
    "audi-a8": ("AUDI", ["A8%"], 2019, 2026), "audi-q8": ("AUDI", ["Q8%"], 2020, 2026), "bmw-x1": ("BMW", ["X1%25E%"], 2019, 2026),
    "bmw-x3": ("BMW", ["X3%30E%"], 2019, 2026), "bmw-x5": ("BMW", ["X5%5%E%"], 2019, 2026), "bmw-5": ("BMW", ["530E%"], 2018, 2026),
    "bmw-3": ("BMW", ["330E%"], 2018, 2026), "bmw-7": ("BMW", ["750E%"], 2022, 2026), "bmw-2at": ("BMW", ["225E%", "230E%"], 2021, 2026),
    "byd-seal-u": ("BYD", ["%SEAL U%"], 2024, 2026), "cupra-formentor": ("CUPRA", ["%FORMENTOR%"], 2020, 2026), "cupra-leon": ("CUPRA", ["%LEON%"], 2020, 2026),
    "ford-kuga": ("FORD", ["%KUGA%"], 2020, 2026), "hyundai-tucson": ("HYUNDAI", ["%TUCSON%"], 2021, 2026), "hyundai-santa-fe": ("HYUNDAI", ["%SANTA%"], 2021, 2026),
    "hyundai-ioniq": ("HYUNDAI", ["IONIQ", "IONIQ P%", "IONIQ H%"], 2017, 2022), "jeep-wrangler": ("JEEP", ["%WRANGLER%"], 2021, 2025),
    "kia-sportage": ("KIA", ["%SPORTAGE%"], 2022, 2026), "kia-sorento": ("KIA", ["%SORENTO%"], 2020, 2026), "kia-niro": ("KIA", ["%NIRO%"], 2017, 2026),
    "kia-xceed": ("KIA", ["%XCEED%"], 2020, 2025), "kia-optima": ("KIA", ["%OPTIMA%"], 2016, 2020), "lr-rr-sport": (L, ["%RANGE ROVER SPORT%"], 2018, 2026),
    "lr-evoque": (L, ["%EVOQUE%"], 2020, 2026), "lr-defender": (L, ["%DEFENDER%"], 2020, 2026), "lr-range-rover": (L, ["RANGE ROVER"], 2018, 2026),
    "lexus-nx": ("LEXUS", ["%NX%450%"], 2021, 2026), "lexus-rx": ("LEXUS", ["%RX%450%"], 2022, 2026), "lynk-01": ("LYNK&CO", ["%01%"], 2021, 2026),
    "mazda-cx60": ("MAZDA", ["%CX-60%", "%CX60%"], 2022, 2026), "mercedes-glc": (M, ["GLC%300%E%"], 2016, 2026), "mercedes-glc350e": (M, ["GLC%350%E%"], 2016, 2019),
    "mercedes-gle": (M, ["GLE%400%E%"], 2022, 2026), "mercedes-e": (M, ["E%300%E%"], 2018, 2026), "mercedes-c": (M, ["C%300%E%"], 2018, 2026),
    "mercedes-a": (M, ["A%250%E%"], 2019, 2026), "mercedes-gla": (M, ["GLA%250%E%"], 2020, 2026), "mercedes-cla": (M, ["CLA%250%E%"], 2019, 2025),
    "mercedes-s": (M, ["S%580%E%"], 2021, 2026), "mitsubishi-outlander-phev": ("MITSUBISHI", ["%OUTLANDER%"], 2013, 2021), "opel-astra": ("OPEL", ["%ASTRA%"], 2022, 2026),
    "peugeot-3008": ("PEUGEOT", ["%3008%"], 2020, 2026), "peugeot-308": ("PEUGEOT", ["%308%"], 2021, 2026), "peugeot-508": ("PEUGEOT", ["%508%"], 2019, 2024),
    "porsche-cayenne": ("PORSCHE", ["%CAYENNE%HYBRID%"], 2018, 2026), "porsche-panamera": ("PORSCHE", ["%PANAMERA%HYBRID%"], 2017, 2026),
    "seat-leon": ("SEAT", ["%LEON%"], 2020, 2026), "skoda-kodiaq": ("SKODA", ["%KODIAQ%"], 2024, 2026), "skoda-superb": ("SKODA", ["%SUPERB%"], 2019, 2026),
    "toyota-rav4": ("TOYOTA", ["%RAV4%"], 2020, 2026), "toyota-chr": ("TOYOTA", ["%C-HR%"], 2023, 2026), "toyota-prius": ("TOYOTA", ["%PRIUS%"], 2017, 2026),
    "vw-tiguan": (V, ["%TIGUAN%"], 2020, 2026), "vw-touareg": (V, ["%TOUAREG%"], 2020, 2026), "vw-passat": (V, ["%PASSAT%"], 2015, 2026),
    "vw-golf": (V, ["%GOLF%"], 2014, 2026), "vw-arteon": (V, ["%ARTEON%"], 2020, 2024), "vw-tayron": (V, ["%TAYRON%"], 2024, 2026),
    "volvo-xc60": ("VOLVO", ["%XC60%"], 2017, 2026), "volvo-xc90": ("VOLVO", ["%XC90%"], 2015, 2026), "volvo-v60": ("VOLVO", ["%V60%"], 2013, 2026),
    "volvo-v90": ("VOLVO", ["%V90%"], 2017, 2025), "volvo-s60": ("VOLVO", ["%S60%"], 2019, 2024), "volvo-s90": ("VOLVO", ["%S90%"], 2017, 2024),
}
DIESEL = re.compile(r"\d ?de\b|^D\d")  # C 300de, D6
KOMBI, SEDAN = "stationwagen", "sedan"
# motor i databasen → (RDW-nyckel, val, rader). En rad: (till och med årsmodell, förbränningsmotorns kW). Sista raden (None) är nyaste årsmodellen.
# val: namn (regex mot handelsbenaming), kaross, diesel, nedc (raderna till och med det året har bara NEDC-värden)
S = lambda *r: list(r)
MOTORER = {
    ("audi-q3", "45 TFSI e"): ("audi-q3", {}, S((None, (110,)))),
    ("audi-q5", "50 TFSI e"): ("audi-q5", {}, S((2021, (185,)), (2025, (195,)), (None, (185,)))),
    ("audi-a6-avant", "50 TFSI e"): ("audi-a6-avant", {"kaross": KOMBI}, S((2020, (185,)), (2022, (195,)), (2025, (195,)), (None, (185,)))),
    ("audi-a3", "45 TFSI e"): ("audi-a3", {"namn": "45|200"}, S((2024, (110,)), (2025, (130,)), (None, (130,)))),
    ("audi-q7", "60 TFSI e"): ("audi-q7", {}, S((2023, (250,)), (2025, (250,)), (None, (250,)))),
    ("audi-a7", "55 TFSI e"): ("audi-a7", {}, S((2021, (185,)), (None, (195,)))),
    ("audi-a8", "60 TFSI e"): ("audi-a8", {}, S((2025, (250,)), (None, (250,)))),
    ("audi-q8", "60 TFSI e quattro laddhybrid 490"): ("audi-q8", {}, S((2025, (250,)), (None, (250,)))),
    ("audi-q8", "60 TFSI e quattro laddhybrid 462"): ("audi-q8", {}, S((None, (250,)))),
    ("bmw-x1", "xDrive25e"): ("bmw-x1", {}, S((2025, (100,)), (None, (100,)))),
    ("bmw-x1-2", "xDrive25e"): ("bmw-x1", {}, S((None, (92,)))),
    ("bmw-x3", "xDrive30e"): ("bmw-x3", {}, S((2024, (135,)), (2025, (140,)), (None, (140,)))),
    ("bmw-x5", "xDrive50e"): ("bmw-x5", {}, S((2025, (230,)), (None, (230,)))),
    ("bmw-5-touring", "530e"): ("bmw-5", {"kaross": KOMBI}, S((None, (135,)))),
    ("bmw-5", "530e"): ("bmw-5", {"kaross": SEDAN}, S((2025, (140,)), (None, (140,)))),
    ("bmw-3", "330e"): ("bmw-3", {"kaross": SEDAN}, S((2024, (135,)), (2025, (135,)), (None, (135,)))),
    ("bmw-3-touring", "330e laddhybrid"): ("bmw-3", {"kaross": KOMBI, "namn": "^330E$"}, S((2023, (135,)), (2025, (135,)), (None, (135,)))),
    ("bmw-3-touring", "330e xDrive"): ("bmw-3", {"kaross": KOMBI, "namn": "XDRIVE"}, S((2023, (135,)), (2025, (135,)), (None, (135,)))),
    ("bmw-7", "750e"): ("bmw-7", {}, S((2025, (230,)), (None, (230,)))),
    ("bmw-2-active-tourer", "225e"): ("bmw-2at", {}, S((2025, (100,)), (None, (100,)))),
    ("bmw-2-active-tourer", "230e"): ("bmw-2at", {}, S((2025, (110,)), (None, (110,)))),
    ("byd-seal-u", "DM-i laddhybrid 218"): ("byd-seal-u", {}, S((2025, (72,)), (None, (72,)))),
    ("byd-seal-u", "DM-i laddhybrid 324"): ("byd-seal-u", {}, S((2025, (96,)), (None, (96,)))),
    ("cupra-formentor", "e-Hybrid"): ("cupra-formentor", {}, S((2024, (110,), 80), (2025, (130,)), (None, (130,)))),
    ("cupra-leon-st", "e-Hybrid"): ("cupra-leon", {}, S((2024, (110,), 80), (2025, (110,), 85), (None, (110,), 85))),
    ("ford-kuga", "Laddhybrid"): ("ford-kuga", {}, S((2021, (112,)), (2023, (112,)), (2025, (111,)), (None, (111,)))),
    ("hyundai-tucson", "Laddhybrid"): ("hyundai-tucson", {}, S((2024, (132,), 67), (2025, (118,)), (None, (132,), 92))),
    ("hyundai-santa-fe", "Laddhybrid"): ("hyundai-santa-fe", {}, S((2025, (118,)), (None, (132,), 92))),
    ("hyundai-ioniq", "Laddhybrid"): ("hyundai-ioniq", {}, S((None, (77,), 44))),
    ("jeep-wrangler", "4xe"): ("jeep-wrangler", {}, S((2025, (200,)), (None, (200,)))),
    ("kia-sportage", "Laddhybrid"): ("kia-sportage", {}, S((2024, (132,), 67), (2025, (118,)), (None, (132,), 92))),
    ("kia-sorento", "Laddhybrid"): ("kia-sorento", {}, S((2025, (132, 118)), (None, (132,), 92))),
    ("kia-niro", "Laddhybrid"): ("kia-niro", {}, S((2025, (77, 68), 62), (None, (77, 68), 62))),
    ("kia-xceed", "1.6"): ("kia-xceed", {}, S((2025, (77,)), (None, (77,)))),
    ("kia-niro-1", "Plug-in"): ("kia-niro", {}, S((None, (77,), 44))),
    ("kia-optima-sw", "2.0"): ("kia-optima", {}, S((None, (113, 115)))),
    ("lr-rr-sport", "P460e"): ("lr-rr-sport", {}, S((2025, (294,)), (None, (294, 280)))),
    ("lr-evoque", "P300e"): ("lr-evoque", {}, S((2025, (147, 118)), (None, (147, 118)))),
    ("lr-defender", "110 P400e"): ("lr-defender", {}, S((2025, (221,)), (None, (221, 165)))),
    ("lr-range-rover", "P460e"): ("lr-range-rover", {}, S((2025, (294,)), (None, (294, 280)))),
    ("lexus-nx", "450h+"): ("lexus-nx", {}, S((2025, (136,)), (None, (108,)))),
    ("lexus-rx", "450h+"): ("lexus-rx", {}, S((2025, (136,)), (None, (108,)))),
    ("lynk-01", "Laddhybrid 261"): ("lynk-01", {}, S((None, (132,)))),
    ("lynk-01", "Laddhybrid 276"): ("lynk-01", {}, S((2025, (102,)), (None, (102,)))),
    ("mazda-cx60", "e-Skyactiv PHEV"): ("mazda-cx60", {}, S((2025, (141,)), (None, (141,)))),
    ("mercedes-glc", "GLC 300 e"): ("mercedes-glc", {}, S((2025, (150,)), (None, (150,)))),
    ("mercedes-gle", "GLE 400 e"): ("mercedes-gle", {}, S((2025, (185,)), (None, (185,)))),
    ("mercedes-e-kombi", "E 300 e"): ("mercedes-e", {"kaross": KOMBI}, S((2025, (150,)), (None, (150,)))),
    ("mercedes-e-kombi-w213", "E 300 e"): ("mercedes-e", {"kaross": KOMBI}, S((None, (155,)))),
    ("mercedes-c", "C 300 e"): ("mercedes-c", {"namn": "^C "}, S((2025, (150,)), (None, (150,)))),
    ("mercedes-a", "A 250 e"): ("mercedes-a", {}, S((2022, (118,)), (2025, (120,)), (None, (120,)))),
    ("mercedes-gla", "GLA 250 e"): ("mercedes-gla", {}, S((2023, (118,)), (2025, (120,)), (None, (120,)))),
    ("mercedes-cla", "CLA 250 e"): ("mercedes-cla", {}, S((2022, (118,)), (None, (120,)))),
    ("mercedes-s", "S 580 e"): ("mercedes-s", {}, S((2025, (270,)), (None, (330,)))),
    ("mercedes-c-kombi-4", "C 300e"): ("mercedes-c", {"namn": "^C "}, S((None, (155,)))),
    ("mercedes-c-kombi-4", "C 300de"): ("mercedes-c", {"namn": "^C ", "diesel": 1}, S((None, (143,)))),
    ("mercedes-glc-1", "GLC 350e"): ("mercedes-glc350e", {"nedc": 2018}, S((None, (155,)))),
    ("mercedes-glc-1", "GLC 300e"): ("mercedes-glc", {}, S((None, (155,)))),
    ("mercedes-glc-1", "GLC 300de"): ("mercedes-glc", {"diesel": 1}, S((None, (143,)))),
    ("mitsubishi-outlander-phev", "2.4 PHEV"): ("mitsubishi-outlander-phev", {"nedc": 2018}, S((2018, (89,)), (None, (99,)))),
    ("opel-astra-st", "Laddhybrid"): ("opel-astra", {}, S((2025, (110,), 81), (None, (110, 132), 92))),
    ("peugeot-3008", "Laddhybrid 195"): ("peugeot-3008", {}, S((2025, (110,), 92), (None, (110,), 92))),
    ("peugeot-3008-2", "Laddhybrid 225"): ("peugeot-3008", {}, S((None, (133,)))),
    ("peugeot-3008-2", "Laddhybrid Hybrid4"): ("peugeot-3008", {}, S((None, (147,)))),
    ("peugeot-308sw", "Laddhybrid 180"): ("peugeot-308", {}, S((2023, (110,), 81), (2025, (110,), 81), (None, (110,), 92))),
    ("peugeot-508sw", "Laddhybrid 225"): ("peugeot-508", {}, S((None, (133,)))),
    ("porsche-cayenne", "E-Hybrid 470"): ("porsche-cayenne", {}, S((2023, (250,)), (2025, (224,)), (None, (224,)))),
    ("porsche-cayenne", "S E-Hybrid 519"): ("porsche-cayenne", {}, S((2025, (260,)), (None, (260,)))),
    ("porsche-cayenne", "Turbo E-Hybrid 739"): ("porsche-cayenne", {}, S((2023, (404,)), (2025, (441,)), (None, (441,)))),
    ("porsche-panamera", "4 E-Hybrid"): ("porsche-panamera", {"namn": "4 E-H"}, S((2020, (243,)), (2023, (243,)), (2025, (224,)), (None, (224,)))),
    ("porsche-panamera", "Turbo S E-Hybrid"): ("porsche-panamera", {"namn": "TURBO S"}, S((2020, (404,)), (2024, (420,)), (2025, (441,)), (None, (441,)))),
    ("seat-leon-st", "e-Hybrid"): ("seat-leon", {}, S((2024, (110,), 80), (2025, (110,), 85), (None, (110,), 85))),
    ("skoda-kodiaq", "Laddhybrid"): ("skoda-kodiaq", {}, S((2025, (110,)), (None, (110,)))),
    ("skoda-superb", "Laddhybrid"): ("skoda-superb", {}, S((2025, (110,)), (None, (110,)))),
    ("skoda-superb-3", "iV"): ("skoda-superb", {}, S((None, (115,)))),
    ("toyota-rav4", "Laddhybrid"): ("toyota-rav4", {}, S((2025, (136,)), (None, (105,), 192))),
    ("toyota-chr", "Laddhybrid"): ("toyota-chr", {}, S((2025, (111,)), (None, (113,)))),
    ("toyota-prius", "Laddhybrid"): ("toyota-prius", {}, S((2025, (111,)), (None, (111,)))),
    ("vw-tiguan", "eHybrid 204"): ("vw-tiguan", {}, S((2025, (110,)), (None, (110,)))),
    ("vw-tiguan-2", "eHybrid 245"): ("vw-tiguan", {}, S((None, (110,)))),
    ("vw-touareg", "eHybrid 381"): ("vw-touareg", {}, S((2025, (250,)), (None, (250,)))),
    ("vw-touareg", "R eHybrid"): ("vw-touareg", {}, S((2025, (250,)), (None, (250,)))),
    ("vw-passat", "eHybrid"): ("vw-passat", {}, S((2025, (110,)), (None, (110,)))),
    ("vw-passat-b8", "GTE"): ("vw-passat", {"nedc": 2018}, S((2018, (115,)), (None, (115,)))),
    ("vw-golf", "eHybrid"): ("vw-golf", {}, S((2023, (110,), 80), (2025, (110,), 85), (None, (110,), 85))),
    ("vw-golf-7", "GTE"): ("vw-golf", {"nedc": 2019}, S((None, (110,)))),
    ("vw-arteon", "eHybrid"): ("vw-arteon", {}, S((None, (115,)))),
    ("vw-tayron", "eHybrid laddhybrid 204"): ("vw-tayron", {}, S((2025, (110,)), (None, (110,)))),
    ("vw-tayron", "eHybrid laddhybrid 272"): ("vw-tayron", {}, S((2025, (130,)), (None, (130,)))),
    ("volvo-xc60", "T6 AWD"): ("volvo-xc60", {}, S((2021, (186,), 65), (2025, (186,), 107), (None, (186, 184)))),
    ("volvo-xc60", "T8 AWD"): ("volvo-xc60", {}, S((2021, (223, 233)), (2025, (228,)), (None, (228,)))),
    ("volvo-xc90", "T8 AWD"): ("volvo-xc90", {}, S((2021, (223,)), (2025, (228,)), (None, (228,)))),
    ("volvo-v60", "T6 AWD"): ("volvo-v60", {}, S((2021, (186,), 65), (2025, (186,), 107), (None, (186,)))),
    ("volvo-v90", "T6 AWD"): ("volvo-v90", {}, S((2021, (186,), 65), (None, (186,), 107))),
    ("volvo-s60", "T6 AWD"): ("volvo-s60", {}, S((2021, (186,), 65), (None, (186,), 107))),
    ("volvo-s90", "T8 AWD"): ("volvo-s90", {}, S((2021, (223,)), (None, (228,)))),
    ("volvo-v60-1", "D6 AWD"): ("volvo-v60", {"nedc": 2018, "diesel": 1}, S((None, (158, 162, 120)))),
}


def _fraga(ds, **p):
    qs = "&".join("$" + k + "=" + urllib.parse.quote(str(v)) for k, v in p.items())
    os.makedirs(CACHE, exist_ok=True)
    f = os.path.join(CACHE, hashlib.md5((ds + qs).encode()).hexdigest() + ".json")
    if os.path.exists(f):
        return json.load(open(f))
    for _ in range(4):
        r = subprocess.run(["curl", "-s", "-m", "90", f"https://opendata.rdw.nl/resource/{ds}.json?{qs}"], capture_output=True, text=True).stdout
        try:
            j = json.loads(r)
        except ValueError:
            j = None
        if isinstance(j, list):
            json.dump(j, open(f, "w"))
            time.sleep(.3)
            return j
        time.sleep(4)
    raise RuntimeError(f"RDW svarade inte: {ds} {p}")


def _halvar(a):
    marke, monster, y, h = a
    lo, hi = (f"{y}0101", f"{y}0630") if h == 0 else (f"{y}0701", f"{y}1231")
    w = " OR ".join(f"upper(handelsbenaming) like '{p}'" for p in monster)
    k = _fraga("m9d7-ebf2", select="kenteken,handelsbenaming,inrichting",
               where=f"merk='{marke}' AND ({w}) AND datum_eerste_toelating between '{lo}' and '{hi}'", limit=250)
    if not k:
        return []
    namn = {x["kenteken"]: x for x in k}
    rader = _fraga("8ys7-d773", where="kenteken in(%s) AND klasse_hybride_elektrisch_voertuig='OVC-HEV'" % ",".join("'" + x + "'" for x in namn), limit=600)
    per = collections.defaultdict(dict)
    for r in rader:
        c = per[r["kenteken"]]
        el = r["brandstof_omschrijving"] == "Elektriciteit"
        if el:
            c["ekw"] = r.get("netto_max_vermogen_elektrisch") or r.get("nominaal_continu_maximumvermogen")
        else:
            c["kw"], c["diesel"] = r.get("nettomaximumvermogen"), r["brandstof_omschrijving"] == "Diesel"
        c.update({("E" if el else "") + k: v for k, v in r.items()})
    ut = []
    for nr, c in per.items():
        g = lambda f: next((float(c[p + f]) for p in ("", "E") if c.get(p + f)), None)
        kwh = lambda v: v and (v / 10 if v > 60 else v)
        ut.append({"y": y, "namn": namn[nr]["handelsbenaming"].upper(), "kaross": namn[nr].get("inrichting"), "diesel": c.get("diesel", False),
                   "kw": round(float(c.get("kw") or 0)), "ekw": round(float(c.get("ekw") or 0)),
                   "c": g("brandstof_verbruik_gewogen_gecombineerd_wltp"), "e": kwh(g("elektrisch_verbruik_extern_opladen_wltp")),
                   "r": g("actie_radius_extern_opladen_wltp"), "g": g("emis_co2_gewogen_gecombineerd_wltp"),
                   "nc": g("brandstofverbruik_gewogen_gecombineerd"), "ne": kwh(g("elektriciteitsverbruik_gewogen_gecombineerd")), "nr": g("actieradius_extern_oplaadbaar")})
    return ut


_MINNE = {}


def rdw(nyckel):
    if nyckel not in _MINNE:
        marke, monster, a, b = RDW[nyckel]
        with ThreadPoolExecutor(3) as ex:
            _MINNE[nyckel] = [x for v in ex.map(_halvar, [(marke, monster, y, h) for y in range(a, b + 1) for h in (0, 1)]) for x in v]
    return _MINNE[nyckel]


med = lambda v: statistics.median(v) if v else None


def annonser(m, o, d):
    """(årsmodell, förbrukning med tomt batteri) och (årsmodell, CO2) ur de svenska annonserna för motorn."""
    au = m.get("au") or registervarden.SIDOR.get(m["id"])
    if not au:
        return [], []
    with contextlib.redirect_stderr(io.StringIO()):
        par = marknad.hamta(dict(m, au=au, **{"from": max(o.get("y") or m["from"], m["from"]), "to": min(o.get("to") or m.get("to") or d["adYear"], d["adYear"])}), d, 2)
    diesel = bool(DIESEL.search(o["n"]))
    bilar = [x for x, oo in par if oo is o and ("diesel" in x["drivmedel"].lower()) == diesel]
    if m["b"] == "Mercedes-Benz":  # E 300 e och E 300 de har samma effekt: räkna bara annonser där bränslet är utskrivet
        bilar = [x for x in bilar if ("diesel" if diesel else "bensin") in x["drivmedel"].lower()]
    kg = 26.5 if diesel else 23.2
    # bara bilar vars CO2-värde är viktat (alltså laddhybrider): hybrider utan laddsladd har samma drivmedel i annonserna och ofta samma effekt
    return ([(x["year"], x["forbr"]) for x in bilar if x["forbr"] and registervarden.HOG <= x["forbr"] <= 14 and x["co2"] and x["co2"] / kg < .75 * x["forbr"]],
            [(x["year"], x["co2"]) for x in bilar if x["co2"]])


def volvo_cs(m):
    """Förbrukning med tomt batteri för Volvos laddhybrider till och med årsmodell 2021: registrets CO2-värde med tomt batteri (t.ex. 196 g/km) / 23,2."""
    bilar = {}
    # S90 har för få annonser med värdet; V90 har samma drivlina
    for y, sida in [(y, s) for y in range(2018, 2022) for s in registervarden.SIDOR[m["id"]].replace("S90", "S90,Volvo/V90").split(",")]:
        for blad in ("", "?page=2"):
            try:
                txt = marknad.A._get(f"{sida}/y-{y}{blad}")
            except RuntimeError:
                break
            bilar.update({x["id"]: x for x in marknad.A.listings(txt)})
    # 335 hk och uppåt: Volvos bensinbilar utan laddsladd i de här modellerna har högst 320 hk
    v = [x["co2"] / 23.2 for x in bilar.values() if x["hk"] >= 335 and x["co2"] and 120 <= x["co2"] <= 240 and x["drivmedel"] in ("El/Bensin", "Hybrid")]
    return v


def motor(m, o, d):
    """Raderna för en motor: [{tom, c, e, elr, cs, g, nedc, ny, hur}], och text om hur värdena är framtagna."""
    traff = [v for (mid, n), v in MOTORER.items() if mid == m["id"] and o["n"].startswith(n)]
    if len(traff) != 1:
        return None
    nyckel, val, rader = traff[0]
    diesel = bool(val.get("diesel"))
    kg = 26.5 if diesel else 23.2
    alla = [x for x in rdw(nyckel) if x["diesel"] == diesel and re.search(val.get("namn", ""), x["namn"]) and val.get("kaross") in (None, x["kaross"])]
    a_cs, a_co2 = annonser(m, o, d)
    forst, slut = o.get("y") or m["from"], o.get("to") or m.get("to")
    ut, fr = [], forst
    for rad in rader:
        tom, kw, ekw = rad[0], rad[1], rad[2] if len(rad) > 2 else None
        till = tom or slut or 2099
        ny = tom is None and till >= 2026   # nyaste årsmodellen med 2026 års viktning
        nedc = val.get("nedc", 0) >= till
        grupp = [x for x in alla if x["kw"] in kw and (ekw is None or abs(x["ekw"] - ekw) <= 2)]
        # registreringsåret kan ligga ett år efter årsmodellen; 2026 års värden tas ur alla bilar med den nya viktningen
        inom = grupp if ny else [x for x in grupp if fr <= x["y"] <= till] or [x for x in grupp if fr - 1 <= x["y"] <= till + 1]
        r = {"tom": tom, "nedc": nedc, "ny": ny, "hur": ""}
        # 2026 års viktade värden för tunga bilar är så höga (över 4,3 l) att de kan förväxlas med förbrukningen med tomt batteri
        cs_a = [v for y, v in a_cs if fr <= y <= till and (not ny or not ut or v > .75 * ut[-1]["cs"])]
        if nedc:
            v = [x for x in inom if x["nc"]]
            r.update(c=med([x["nc"] for x in v]), e=med([x["ne"] for x in v if x["ne"]]), elr=med([x["nr"] for x in v if x["nr"]]), g=None, n=len(v))
            r["cs_f"] = r["c"] * (r["elr"] + 25) / 25
        else:
            v = [x for x in inom if x["c"] and x["e"]]
            cg = lambda x: x["g"] / kg if x["g"] and abs(x["g"] / kg - x["c"]) > max(.1, .1 * x["c"]) else x["c"]
            rr = med([x["r"] for x in v if x["r"]]) or (ut[-1]["elr"] if ut else None)
            # vilken viktning värdet är räknat med: den som ger rimlig förbrukning med tomt batteri
            ref = med(cs_a) or (ut[-1]["cs"] if ut else None) or med([x["c"] / (1 - uf(x["r"], 800)) for x in v if x["r"] and x["y"] <= 2024])
            dn = lambda x: min((800, 2200), key=lambda q: abs(math.log(cg(x) / (1 - uf(x["r"] or rr, q)) / ref))) if ref else (2200 if x["y"] >= 2026 else 800)
            v = [x for x in v if dn(x) == (2200 if ny else 800)]
            if len(v) >= 3:
                r.update(c=med([cg(x) for x in v]), e=med([x["e"] for x in v if x["e"] / uf(x["r"] or rr, 2200 if ny else 800) >= 13]), elr=med([x["r"] for x in v if x["r"]]) or None, g=med([x["g"] for x in v if x["g"]]), n=len(v))
                rx = r["elr"] or rr
                r["cs_f"] = med([(x["g"] / kg if x["g"] else x["c"]) / (1 - uf(x["r"] or rx, 2200 if ny else 800)) for x in v])
                if not r["elr"]:
                    r["elr"] = uf_inv(1 - r["c"] / (med(cs_a) if len(cs_a) >= 5 else ut[-1]["cs"]), 2200) if ny and kw != rader[-2][1] else rx
                    r["cs_f"] = r["c"] / (1 - uf(r["elr"], 2200)) if ny else r["cs_f"]
                    r["hur"] += " räckvidd saknas i registret;"
            elif ny and ut:
                f = ut[-1]
                sv = [g for y, g in a_co2 if y >= 2026 and g / kg > 1.6 * f["c"] and g / kg < .8 * f["cs"]]
                c = med(sv) / kg if len(sv) >= 3 else f["cs"] * (1 - uf(f["elr"], 2200))
                r.update(c=c, e=f["e"] / uf(f["elr"], 800) * uf(f["elr"], 2200), elr=f["elr"], cs_f=f["cs"], g=c * kg, n=0)
                r["hur"] += f" 2026 års värde ur svenska annonser ({len(sv)});" if len(sv) >= 3 else " 2026 års värde RÄKNAT med formeln;"
            else:
                raise SystemExit(f"{m['id']} {o['n']} rad {tom}: bara {len(v)} bilar i RDW")
        volvo = m["b"] == "Volvo" and till <= 2021 and not diesel
        if volvo:
            cs_a = volvo_cs(m)
        r["n_cs"], r["cs_a"] = len(cs_a), med(cs_a)
        r["cs"] = r["cs_a"] if len(cs_a) >= 5 else r["cs_f"]
        r["hur"] += f" cs ur {len(cs_a)} svenska bilar;" if len(cs_a) >= 5 else " cs räknat;"
        if volvo:
            r["cs"] = r["cs_a"]
            r["elr"] = uf_inv(1 - r["c"] / r["cs"], 2200 if ny else 800)
            r["hur"] += " elräckvidd räknad ur c och cs;"
        r["sv26"] = [g for y, g in a_co2 if y >= 2026]
        ut.append(r)
        fr = till + 1
    # säljs årsmodell 2026 i Sverige mest med den äldre viktningens värden (bilar registrerade före årsskiftet) räknas 2026 dit
    if len(ut) > 1 and ut[-1]["ny"]:
        sv = [g / kg for g in ut[-1]["sv26"] if g / kg < .8 * ut[-1]["cs"]]
        if len(sv) >= 5 and abs(math.log(med(sv) / ut[-2]["c"])) < abs(math.log(med(sv) / ut[-1]["c"])) and rader[-1][1:] == rader[-2][1:]:
            ut[-2]["tom"] = 2026
            ut[-2]["hur"] += f" årsmodell 2026 i svenska annonser har de äldre värdena ({len(sv)} bilar);"
    return ut


def js(ut):
    t = lambda v, n=1: ("%g" % round(v, n))
    s = ut[-1]
    falt = f'c:{t(s["c"])},e:{t(s["e"])},elr:{t(s["elr"], 0)},cs:{t(s["cs"])}'
    if s["ny"]:
        falt += f',g:{t(s["g"], 0)}'
    if s["nedc"]:
        falt += ",nc:1"
    if len(ut) > 1:
        falt += ",tid:[" + ",".join("[" + ",".join([str(r["tom"]), t(r["c"]), t(r["e"]), t(r["elr"], 0), t(r["cs"])] + (["1"] if r["nedc"] else [])) + "]" for r in ut[:-1]) + "]"
    return falt


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("modeller", nargs="*")
    ap.add_argument("--skriv", action="store_true")
    a = ap.parse_args()
    d = _data.ladda()
    for m in d["models"]:
        if a.modeller and m["id"] not in a.modeller:
            continue
        for o in m["g"][0]["o"]:
            if o["f"] != "P":
                continue
            ut = motor(m, o, d)
            if ut is None:
                print(f"{m['id']} | {o['n']}: saknas i MOTORER")
                continue
            print(f"{m['id']} | {o['n']} | {js(ut)}")
            for r in ut:
                print(f"      –{r['tom'] or ''}: {r['n']} bilar, cs formel {r['cs_f']:.1f} annonser {r['cs_a']} ({r['n_cs']});{r['hur']}", flush=True)
            if a.skriv:
                _data_fil = os.path.join(HAR, "..", "data", "modeller")
                for f in sorted(os.listdir(_data_fil)):
                    p = os.path.join(_data_fil, f)
                    s = open(p, encoding="utf-8").read()
                    i = s.find('{id:"' + m["id"] + '"')
                    if i < 0:
                        continue
                    j = s.find('n:"' + o["n"] + '"', i)
                    k = s.index("}", j)
                    seg = s[j:k]
                    ny = re.sub(r",(tid:\[\[.*?\]\]|(?:elr|cs|g|nc|dp):[\d.]+)", "", seg)
                    ny, n1 = re.subn(r",c:[\d.]+", "," + js(ut).replace("\\", "") + (",dp:1" if DIESEL.search(o["n"]) else ""), ny, count=1)
                    ny = re.sub(r"(,c:.*?),e:([\d.]+)(.*),e:[\d.]+", r"\1,e:\2\3", ny, count=1)
                    assert n1 == 1 and ny.count(",e:") == 1, ny
                    open(p, "w", encoding="utf-8").write(s[:j] + ny + s[k:])
                    break
