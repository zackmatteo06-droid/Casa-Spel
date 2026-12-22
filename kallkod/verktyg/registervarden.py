#!/usr/bin/env python3
"""Registrerad förbrukning för laddhybrider, ur annonserna (vägtrafikregistrets uppgifter som AutoUncle visar per bil).

    python3 verktyg/registervarden.py                  # alla modeller med laddhybridmotor
    python3 verktyg/registervarden.py volvo-xc60 kia-sportage
    python3 verktyg/registervarden.py --json ut.json   # spara resultatet

För varje laddhybridmotor skrivs tre värden ut, som sedan förs in för hand i data/modeller/<märke>.js:

    c    officiell viktad förbrukning (l/100 km) enligt mätmetoden till och med 2025: medianen av bilarnas låga värden
    cs   förbrukning med tomt batteri (l/100 km): medianen av bilarnas höga värden
    c26  officiell viktad förbrukning enligt 2026 års metod, ur koldioxidvärdet för årsmodell 2026 (g/km delat med 23,2; diesel 26,5)

Registret har två olika värden för samma bil beroende på var annonsen kommer ifrån, därför delas de upp vid 3,6 respektive 4,3 l/100 km.
Sidorna hämtas via verktyg/annonser.py (AutoUncle, en sida i taget med paus, sparas i 14 dagar).
"""
import argparse
import contextlib
import io
import json
import statistics
import sys

import _data
import marknad

# annonssidor för modeller som saknar fältet au (se data/LÄSMIG.md); bara sidor där laddhybriden finns behövs
SIDOR = {
    "audi-q3": "Audi/Q3,Audi/Q3 Sportback", "audi-q5": "Audi/Q5,Audi/Q5 Sportback", "audi-a6-avant": "Audi/A6", "audi-a3": "Audi/A3 Sportback,Audi/A3",
    "audi-q7": "Audi/Q7", "bmw-x1": "BMW/X1", "bmw-x3": "BMW/X3", "bmw-x5": "BMW/X5", "bmw-5-touring": "BMW/530e", "bmw-5": "BMW/530e",
    "bmw-3": "BMW/330e", "bmw-7": "BMW/750,BMW/750L", "byd-seal-u": "BYD/Seal U", "cupra-formentor": "Cupra/Formentor", "cupra-leon-st": "Cupra/Leon",
    "ford-kuga": "Ford/Kuga", "hyundai-tucson": "Hyundai/Tucson", "hyundai-santa-fe": "Hyundai/Santa Fe", "hyundai-ioniq": "Hyundai/Ioniq",
    "jeep-wrangler": "Jeep/Wrangler,Jeep/Wrangler Unlimited", "kia-sportage": "Kia/Sportage", "kia-sorento": "Kia/Sorento", "kia-niro": "Kia/Niro",
    "kia-xceed": "Kia/XCeed", "lr-rr-sport": "Land Rover/Range Rover Sport", "lr-evoque": "Land Rover/Range Rover evoque",
    "lr-defender": "Land Rover/Defender", "lr-range-rover": "Land Rover/Range Rover", "lexus-nx": "Lexus/NX450h+,Lexus/NX",
    "lexus-rx": "Lexus/RX450h+,Lexus/RX", "mazda-cx60": "Mazda/CX-60", "mercedes-glc": "Mercedes/GLC300e", "mercedes-gle": "Mercedes/GLE400,Mercedes/GLE350 de",
    "mercedes-e-kombi": "Mercedes/E300", "mercedes-e-kombi-w213": "Mercedes/E300", "mercedes-c": "Mercedes/C300e,Mercedes/C300",
    "mercedes-a": "Mercedes/A250", "mercedes-gla": "Mercedes/GLA250", "mercedes-cla": "Mercedes/CLA250e,Mercedes/CLA250e Shooting Brake",
    "mercedes-s": "Mercedes/S580", "mitsubishi-outlander-phev": "Mitsubishi/Outlander P-HEV,Mitsubishi/Outlander", "opel-astra-st": "Opel/Astra",
    "peugeot-3008": "Peugeot/3008", "peugeot-308sw": "Peugeot/308 SW,Peugeot/308", "peugeot-508sw": "Peugeot/508 SW,Peugeot/508",
    "porsche-cayenne": "Porsche/Cayenne E-Hybrid,Porsche/Cayenne S E-Hybrid,Porsche/Cayenne Turbo E-Hybrid,Porsche/Cayenne E-Hybrid Coupe",
    "porsche-panamera": "Porsche/Panamera 4 E-Hybrid,Porsche/Panamera 4 E-Hybrid Sport Turismo,Porsche/Panamera Turbo S E-Hybrid,Porsche/Panamera 4S E-Hybrid",
    "seat-leon-st": "Seat/Leon ST,Seat/Leon", "skoda-kodiaq": "Skoda/Kodiaq", "skoda-superb": "Skoda/Superb", "skoda-superb-3": "Skoda/Superb",
    "toyota-rav4": "Toyota/RAV4", "toyota-chr": "Toyota/C-HR", "toyota-prius": "Toyota/Prius,Toyota/Prius Plug-in Hybrid", "vw-tiguan": "VW/Tiguan",
    "vw-tiguan-2": "VW/Tiguan", "vw-touareg": "VW/Touareg", "vw-passat": "VW/Passat", "vw-passat-b8": "VW/Passat", "vw-golf": "VW/Golf VIII",
    "vw-golf-7": "VW/Golf VII", "vw-arteon": "VW/Arteon", "volvo-xc60": "Volvo/XC60", "volvo-xc90": "Volvo/XC90", "volvo-v60": "Volvo/V60",
    "volvo-v90": "Volvo/V90", "volvo-v60-1": "Volvo/V60", "volvo-s60": "Volvo/S60", "volvo-s90": "Volvo/S90",
}
LAG, HOG = 3.6, 4.3  # viktade värden ligger under 3,6 l/100 km, värden med tomt batteri över 4,3


def med(v):
    return round(statistics.median(v), 2) if v else None


def modell(m, d, sidor):
    """{motor: {c, n_c, cs, n_cs, c26, n26, ...}} för modellens laddhybridmotorer."""
    motorer = m["g"][0]["o"]
    ladd = [o for o in motorer if o["f"] == "P"]
    au = m.get("au") or SIDOR.get(m["id"])
    if not au:
        return None
    fr = min(o.get("y") or m["from"] for o in ladd)
    till = max(o.get("to") or m.get("to") or d["adYear"] for o in ladd)
    mm = dict(m, au=au, **{"from": max(fr, m["from"]), "to": min(till, d["adYear"])})
    with contextlib.redirect_stderr(io.StringIO()):
        par = marknad.hamta(mm, d, sidor)
    ut = {}
    for o in ladd:
        g_co2 = 26.5 if "de " in (o["n"].lower() + " ") or "diesel" in o["n"].lower() or o["n"].startswith("D") else 23.2
        bilar = [x for x, oo in par if oo is o]
        gamla = [x for x in bilar if x["year"] <= 2025]
        lag = [x["forbr"] for x in gamla if x["forbr"] and x["forbr"] <= LAG]
        co2 = [x["co2"] / g_co2 for x in gamla if x["co2"] and x["co2"] / g_co2 <= LAG]
        hog = [x["forbr"] for x in bilar if x["forbr"] and HOG <= x["forbr"] <= 16]
        nya = [x["co2"] / g_co2 for x in bilar if x["year"] >= 2026 and x["co2"]]
        ut[o["n"]] = {"db_c": o.get("c"), "db_e": o.get("e"), "ar": [o.get("y") or m["from"], o.get("to") or m.get("to") or ""], "bilar": len(bilar),
                      "c": med(lag), "n_c": len(lag), "c_co2": med(co2), "n_co2": len(co2), "cs": med(hog), "n_cs": len(hog),
                      "c26": med(nya), "n26": len(nya)}
    return ut


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("modeller", nargs="*")
    ap.add_argument("--sidor", type=int, default=2)
    ap.add_argument("--json")
    a = ap.parse_args()
    d = _data.ladda()
    alla = {}
    for m in d["models"]:
        if (a.modeller and m["id"] not in a.modeller) or not any(o["f"] == "P" for o in m["g"][0]["o"]):
            continue
        r = modell(m, d, a.sidor)
        if r is None:
            print(f"{m['id']}: inga annonssidor angivna (au eller SIDOR)")
            continue
        alla[m["id"]] = r
        for n, v in r.items():
            print(f"{m['id']:26} {n[:36]:36} {v['ar'][0]}–{v['ar'][1]!s:4} {v['bilar']:3} bilar | databasen c {v['db_c']} | "
                  f"c {v['c']} ({v['n_c']}), ur CO2 {v['c_co2']} ({v['n_co2']}) | cs {v['cs']} ({v['n_cs']}) | 2026: {v['c26']} ({v['n26']})", flush=True)
        if a.json:
            json.dump(alla, open(a.json, "w"), ensure_ascii=False, indent=1)
