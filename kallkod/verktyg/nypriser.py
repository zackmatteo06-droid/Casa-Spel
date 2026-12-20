"""Sök i Skatteverkets nybilsprislista (öppna data, listpris inklusive moms per tillverkningsår 2008–2026).

    python3 verktyg/nypriser.py BMW X6                 # alla rader där märket är BMW och modellnamnet innehåller "X6"
    python3 verktyg/nypriser.py Volvo "V60 " --ar 2019-2026
    python3 verktyg/nypriser.py Kia Niro --min         # bara billigaste per år och drivmedel
    python3 verktyg/nypriser.py BMW X6 --tabell        # en rad per version, med priset för varje år
    python3 verktyg/nypriser.py --uppdatera            # hämta listan på nytt från Skatteverket (kräver curl)

Listan ligger i data/kallor/skv-nybilspriser.tsv.gz (personbilar). Källa: Skatteverket, "Nybilspriser",
https://skatteverket.entryscape.net/rowstore/dataset/fad86bf9-67e3-4d68-829c-7b9a23bc5e42
"""
import argparse, gzip, json, pathlib, subprocess, sys, time

FIL = pathlib.Path(__file__).resolve().parent.parent / "data" / "kallor" / "skv-nybilspriser.tsv.gz"
API = "https://skatteverket.entryscape.net/rowstore/dataset/fad86bf9-67e3-4d68-829c-7b9a23bc5e42/json"


def rader():
    with gzip.open(FIL, "rt", encoding="utf-8") as f:
        next(f)
        for l in f:
            ar, marke, modell, pris, bransle = l.rstrip("\n").split("\t")
            yield int(ar), marke, modell, int(pris), bransle


def sok(marke, ord_=(), ar=None):
    ord_ = [o.lower() for o in ord_]
    for r in rader():
        if r[1].lower() != marke.lower():
            continue
        namn = r[2].lower()
        if all(o in namn for o in ord_) and (not ar or ar[0] <= r[0] <= ar[1]):
            yield r


def uppdatera():
    alla, off = [], 0
    while True:
        r = subprocess.run(["curl", "-s", "-m", "60", f"{API}?_limit=500&_offset={off}"], capture_output=True, text=True)
        d = json.loads(r.stdout)
        alla += d["results"]
        off += 500
        if not d["results"] or off >= d["resultCount"]:
            break
        time.sleep(0.1)
    seen, out = set(), []
    for r in alla:
        if r["fordonstyp"] != "Personbil":
            continue
        try:
            k = (r["tillverkningsar"], r["marke"].strip(), r["modell"].strip(), int(float(r["nybilspris"])), r["bransletyp"])
        except ValueError:
            continue
        if k not in seen:
            seen.add(k)
            out.append(k)
    out.sort(key=lambda k: (k[1].lower(), k[2].lower(), k[0]))
    with gzip.GzipFile(FIL, "wb", mtime=0) as g:
        g.write(("ar\tmarke\tmodell\tnybilspris\tbransle\n" + "".join("\t".join(map(str, k)) + "\n" for k in out)).encode("utf-8"))
    print(f"{len(out)} rader → {FIL}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("marke", nargs="?")
    ap.add_argument("ord", nargs="*")
    ap.add_argument("--ar", help="t.ex. 2019-2026")
    ap.add_argument("--min", action="store_true", help="billigaste per år och drivmedel")
    ap.add_argument("--tabell", action="store_true", help="en rad per version med priset för varje år")
    ap.add_argument("--uppdatera", action="store_true")
    a = ap.parse_args()
    if a.uppdatera:
        uppdatera()
        sys.exit()
    if not a.marke:
        ap.error("ange ett märke")
    ar = tuple(int(x) for x in a.ar.split("-")) if a.ar else None
    if ar and len(ar) == 1:
        ar = (ar[0], ar[0])
    res = sorted(sok(a.marke, a.ord, ar), key=lambda r: (r[0], r[3]))
    if a.min:
        best = {}
        for r in res:
            best.setdefault((r[0], r[4]), r)
        res = sorted(best.values(), key=lambda r: (r[0], r[3]))
    if a.tabell:
        # en rad per versionsnamn och drivmedel, med listpriset (tusen kronor) för varje år
        per = {}
        for r in res:
            per.setdefault((r[2], r[4]), {})[r[0]] = r[3]
        for (namn, br), ar_pris in sorted(per.items(), key=lambda kv: (min(kv[1].values()), kv[0])):
            print(f"{namn[:52]:<52} {br[:10]:<10} " + " ".join(f"{str(y)[2:]}:{p / 1000:g}" for y, p in sorted(ar_pris.items())))
        print(f"{len(per)} versioner (år:pris i tusen kronor)")
        sys.exit()
    for r in res:
        print(f"{r[0]}  {r[3]:>9,}".replace(",", " ") + f"  {r[4]:<10} {r[2]}")
    print(f"{len(res)} rader")
