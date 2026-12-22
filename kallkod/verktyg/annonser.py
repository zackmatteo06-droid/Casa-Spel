"""Annonsdata från AutoUncle (autouncle.se), som samlar svenska bilannonser och anger källan för varje annons.

    python3 verktyg/annonser.py marke BMW                 # vilka modellsidor märket har
    python3 verktyg/annonser.py modell BMW/X6             # antal annonser, medianpris och medianmiltal per årsmodell
    python3 verktyg/annonser.py modell BMW/X6 --ar 2020-2026   # dessutom ett urval annonser per årsmodell (motor, hk, växellåda)

Bara sidor som AutoUncles robots.txt tillåter hämtas (modellsidor och årsmodellssidor utan sökfilter), en i taget med paus.
Blocket hämtas aldrig direkt: blocket.se tillåter inte automatisk hämtning.
Svaren sparas i .cache/annonser/ och återanvänds i 14 dagar.
"""
import argparse, fcntl, json, pathlib, re, statistics, subprocess, sys, time, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "annonser"
BASE = "https://www.autouncle.se/se/begagnade-bilar/"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
PAUS = 1.2
MAX_AGE = 14 * 86400


def _flight(html):
    chunks = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)</script>', html, re.S)
    return "".join(json.loads('"' + c + '"') for c in chunks)


def _get(path):
    """Sidans inbäddade data som text (cachad)."""
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / (re.sub(r"[^A-Za-z0-9._-]+", "_", path) + ".txt")
    if f.exists() and time.time() - f.stat().st_mtime < MAX_AGE:
        return f.read_text(encoding="utf-8")
    url = BASE + urllib.parse.quote(path, safe="/?=&%")
    # en hämtning i taget med paus emellan, även när flera processer kör verktyget samtidigt (låsfil i cachen)
    with open(CACHE / ".las", "a+") as las:
        fcntl.flock(las, fcntl.LOCK_EX)
        las.seek(0)
        try:
            senast = float(las.read().strip() or 0)
        except ValueError:
            senast = 0
        wait = PAUS - (time.time() - senast)
        if wait > 0:
            time.sleep(wait)
        r = subprocess.run(["curl", "-sL", "-m", "40", "-A", UA, "-w", "\n%{http_code}", url], capture_output=True, text=True)
        las.seek(0)
        las.truncate()
        las.write(str(time.time()))
    body, _, code = r.stdout.rpartition("\n")
    if code != "200":
        raise RuntimeError(f"{url}: HTTP {code}")
    txt = _flight(body)
    f.write_text(txt, encoding="utf-8")
    return txt


def _json_at(txt, key):
    """JSON-värdet efter "key": i texten (lista eller objekt)."""
    i = txt.find('"' + key + '":')
    if i < 0:
        return None
    i += len(key) + 3
    return json.JSONDecoder().raw_decode(txt[i:])[0]


def stats(txt):
    """[{year, n, pris, mil}] per årsmodell, ur sidans egen sammanställning."""
    ins = _json_at(txt, "modelYearInsights") or []
    return sorted(({"year": x["year"], "n": x["carsForSaleCount"], "pris": round(x["medianMarketPrice"]),
                    "mil": round(x["medianMileage"] or 0), "min": round(x["minCurrentPrice"]), "max": round(x["maxCurrentPrice"])}
                   for x in ins if x.get("medianMarketPrice")), key=lambda x: -x["year"])


def total(txt):
    m = re.search(r'"resultsInfo":"[^"]*?av ([\d\s  ]+) resultat"', txt)
    return int(re.sub(r"\D", "", m.group(1))) if m else 0


def _register(txt):
    """Vägtrafikregistrets uppgifter per annons ur sidans strukturerade data: {annons-id: {co2 (g/km), forbr (l/100 km)}}.

    För laddhybrider är förbrukningen ibland det viktade värdet (t.ex. 1,1) och ibland värdet med tomt batteri (t.ex. 7,2).
    """
    ut = {}
    starts = list(re.finditer(r'"@id":"https://www\.autouncle\.se/se/d/(\d+)[^"]*#product"', txt))
    for a, b in zip(starts, starts[1:] + [None]):
        seg = txt[a.end():b.start() if b else a.end() + 4000][:4000]
        co2 = re.search(r'"emissionsCO2":(\d+)', seg)
        fc = re.search(r'"fuelConsumption":\{"@type":"QuantitativeValue","value":([\d.]+)', seg)
        ut[a.group(1)] = {"co2": int(co2.group(1)) if co2 else None, "forbr": float(fc.group(1)) if fc else None}
    return ut


def listings(txt):
    out = []
    starts = [m.start() for m in re.finditer(r'\{"title":"[^"]*","carId":"\d+"', txt)]
    for a, b in zip(starts, starts[1:] + [len(txt)]):
        seg = txt[a:b]
        g = lambda p, d=None: (re.search(p, seg) or [None, d])[1]
        alt = g(r'"imageAltText":"([^"]*)"', "")
        hp = re.search(r"(\d+) HK", alt) or re.search(r"(\d+) HK", g(r'"title":"([^"]*)"', ""))
        ref = g(r'"keySpecsElement":"\$L([0-9a-f]+)"')
        spec = {}
        if ref:
            j = txt.find("\n" + ref + ":[")
            if j >= 0:
                line = txt[j:txt.find("\n", j + 1)]
                for k, v in re.findall(r'\["\$","li","(\w+)",.*?\["\$","span",null,\{"children":"([^"]*)"\}\]', line):
                    spec[k] = v
        try:
            out.append({"id": g(r'"carId":"(\d+)"'), "year": int(g(r'"year":(\d+)', 0)), "mil": int(g(r'"km":(\d+)', 0)),
                        "pris": int(g(r'"price":(\d+)', 0)), "kalla": g(r'"sourceName":"([^"]*)"', ""),
                        "privat": g(r'"isPrivateCar":(true|false)') == "true", "hk": int(hp.group(1)) if hp else 0,
                        "version": g(r'"subtitleElement":\[.*?"children":"([^"]*)"\}\]', ""), "titel": g(r'"headlineText":"([^"|]*)', "").strip(),
                        "drivmedel": spec.get("fuel", ""), "vaxel": spec.get("gear", ""), "reg": spec.get("year", "")})
        except (TypeError, ValueError):
            continue
    reg = _register(txt)
    for x in out:
        x.update(reg.get(x["id"]) or {"co2": None, "forbr": None})
    return [x for x in out if x["pris"] and x["year"]]


def modellsidor(marke):
    txt = _get(marke)
    return sorted(set(urllib.parse.unquote(s) for s in re.findall(r'/se/begagnade-bilar/' + re.escape(urllib.parse.quote(marke)) + r'/([^"/?\\]+)', txt)
                      if not re.match(r"(y|f|g|b|dlp)-", s)))


def modell(path, ar=None, sidor=1):
    """Per årsmodell: statistik, och med ar=(från, till) ett urval annonser från varje årsmodellssida."""
    txt = _get(path)
    res = {"path": path, "antal": total(txt), "ar": stats(txt), "annonser": listings(txt)}
    if ar:
        seen = {x["id"] for x in res["annonser"]}
        for s in res["ar"]:
            if not (ar[0] <= s["year"] <= ar[1]):
                continue
            # sidorna ligger sorterade efter hur bra köp AutoUncle tycker att annonsen är, så de första sidorna har lägre priser
            # än resten: finns fler sidor än vi hämtar tas de jämnt utspridda (första, mellersta, sista)
            antal = max(1, -(-s["n"] // 25))
            valda = list(range(1, antal + 1)) if antal <= sidor else sorted({1 + round(i * (antal - 1) / (sidor - 1)) for i in range(sidor)} if sidor > 1 else {(antal + 1) // 2})
            for p in valda:
                try:
                    t2 = _get(f"{path}/y-{s['year']}" + (f"?page={p}" if p > 1 else ""))
                except RuntimeError as e:
                    print("  ", e, file=sys.stderr)
                    break
                for x in listings(t2):
                    if x["id"] not in seen and x["year"] == s["year"]:
                        seen.add(x["id"])
                        res["annonser"].append(x)
    return res


def skriv(res, ar=None):
    print(f"{res['path']}: {res['antal']} annonser")
    for s in res["ar"]:
        if ar and not (ar[0] <= s["year"] <= ar[1]):
            continue
        print(f"  {s['year']}: {s['n']:>4} annonser, median {s['pris']:>9,} kr, {s['mil']:>6,} mil".replace(",", " "))
    grupper = {}
    for x in res["annonser"]:
        if ar and not (ar[0] <= x["year"] <= ar[1]):
            continue
        grupper.setdefault((x["drivmedel"], x["hk"], x["vaxel"]), []).append(x)
    if grupper:
        print("  urval per drivmedel, hk och växellåda (antal, årsmodeller, medianpris, vanligaste versionsnamn):")
    for (f, hk, vx), xs in sorted(grupper.items(), key=lambda kv: -len(kv[1])):
        ys = sorted(x["year"] for x in xs)
        namn = {}
        for x in xs:
            namn[x["version"]] = namn.get(x["version"], 0) + 1
        top = ", ".join(n for n, _ in sorted(namn.items(), key=lambda kv: -kv[1])[:3])
        print(f"    {len(xs):>3} st  {f:<14} {hk:>4} hk  {vx:<8} {ys[0]}–{ys[-1]}  {int(statistics.median(x['pris'] for x in xs)):>9,} kr  {top}".replace(",", " "))


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("vad", choices=["marke", "modell"])
    ap.add_argument("namn")
    ap.add_argument("--ar")
    ap.add_argument("--sidor", type=int, default=1)
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    if a.vad == "marke":
        print("\n".join(modellsidor(a.namn)))
    else:
        ar = tuple(int(x) for x in a.ar.split("-")) if a.ar else None
        res = modell(a.namn, ar, a.sidor)
        print(json.dumps(res, ensure_ascii=False)) if a.json else skriv(res, ar)
