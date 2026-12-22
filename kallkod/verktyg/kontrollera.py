"""Kontrollerar bildatabasen: dubbletter, saknade fält, orimliga värden, årsmodeller utan motor,
priser som inte stämmer med Skatteverkets lista, annonsdata, leasing och foton som pekar fel.

    python3 verktyg/kontrollera.py            # hela databasen
    python3 verktyg/kontrollera.py bmw-x6     # bara vissa modeller (id), visar även varningar för dem

Fel stoppar bygget (bygg.py kör kontrollen först). Varningar stoppar inte, men bör åtgärdas eller förklaras.
"""
import pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import _data  # noqa: E402
import nypriser  # noqa: E402

ROOT = _data.ROOT
TYPER = {"SUV", "Kombi", "Sedan", "Halvkombi", "Sportbil"}
DRIVMEDEL = {"B", "D", "H", "P", "E"}
FOTO = ROOT.parent / "bilkollen" / "img" / "foto"
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
namn = lambda s: re.sub(r"\s+", " ", s.strip().lower())


def _skv_index():
    idx = {}
    for ar, marke, modell, pris, _ in nypriser.rader():
        idx.setdefault((ar, norm(marke), namn(modell)), set()).add(pris)
    return idx


def kontrollera(d=None, bara=None):
    """Returnerar (fel, varningar) som listor med text."""
    d = d or _data.ladda()
    fel, varn = [], []
    F = lambda i, t: fel.append(f"{i}: {t}")
    V = lambda i, t: varn.append(f"{i}: {t}")
    now, oldest = d["now"], d["oldest"]
    models = d["models"]
    ids = [m.get("id") for m in models]
    by = {m["id"]: m for m in models if m.get("id")}
    skv = None

    # dubbletter
    for i in sorted({i for i in ids if ids.count(i) > 1}, key=str):
        F(i, "samma id finns flera gånger")
    visn = {}
    for m in models:
        visn.setdefault((m.get("b"), m.get("n")), []).append(m.get("id"))
    for (b, n), xs in visn.items():
        if len(xs) > 1:
            F(xs[0], f"samma märke och namn ({b} {n}) som {', '.join(xs[1:])}: ge generationerna olika namn")

    for m in models:
        i = m.get("id") or "(utan id)"
        if bara and i not in bara:
            continue
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", str(i)):
            F(i, "id får bara ha små bokstäver, siffror och bindestreck")
        for k in ("b", "n", "t", "from", "p", "col", "dep", "ins", "svc", "trunk", "rel", "war", "pro", "con", "pe", "ce", "g", "design", "comf", "shape"):
            if m.get(k) in (None, "", []):
                F(i, f"fältet {k} saknas")
        if "ncap" not in m:
            F(i, "fältet ncap saknas (skriv null om bilen inte är testad)")
        if m.get("t") not in TYPER:
            F(i, f"t ska vara en av {sorted(TYPER)}, är {m.get('t')!r}")
        fr, to = m.get("from"), m.get("to")
        if not isinstance(fr, int) or not 1990 <= fr <= now:
            F(i, f"from ({fr}) ska vara ett årtal mellan 1990 och {now}")
            continue
        if to is not None and (not isinstance(to, int) or to < fr or to >= now):
            F(i, f"to ({to}) ska vara ett årtal från {fr} till {now - 1}; en modell som säljs ny har inget to")
        last = to or now
        rng = lambda k, lo, hi: (isinstance(m.get(k), (int, float)) and lo <= m[k] <= hi) or F(i, f"{k} = {m.get(k)!r} ligger utanför {lo}–{hi}")
        rng("p", 60000, 5000000); rng("dep", .05, .3); rng("ins", 2000, 60000); rng("svc", 1000, 30000)
        rng("trunk", 50, 2500); rng("rel", 1, 5); rng("war", 1, 10); rng("design", 1, 5); rng("comf", 1, 5)
        if m.get("ncap") is not None and m.get("ncap") not in (0, 1, 2, 3, 4, 5):
            F(i, f"ncap = {m.get('ncap')!r} ska vara 0–5 eller null")
        if m.get("b") not in d["brandRep"]:
            V(i, f"märket {m.get('b')} saknas i BRAND_REP (reparationskostnad räknas med standardvärdet)")
        if m.get("b") not in d["brandLux"]:
            V(i, f"märket {m.get('b')} saknas i BRAND_LUX (lyxnivå räknas med standardvärdet)")
        if m.get("dr") not in (None, "F", "R"):
            F(i, f"dr = {m.get('dr')!r} ska vara \"F\" (framhjulsdrift) eller \"R\" (bakhjulsdrift)")
        if m.get("tr") not in (None, "A", "M"):
            F(i, f"tr = {m.get('tr')!r} ska vara \"A\" (automat) eller \"M\" (manuell)")

        grupper = m.get("g") or []
        if not grupper or not grupper[0].get("o"):
            F(i, "första gruppen i g ska vara motorerna")
            continue
        for g in grupper:
            ns = [o.get("n") for o in g.get("o", [])]
            for n in sorted({n for n in ns if ns.count(n) > 1}, key=str):
                F(i, f"{g.get('k')}: valet {n!r} finns flera gånger")
            if not g.get("k") or not g.get("o"):
                F(i, "en grupp i g saknar namn (k) eller val (o)")
        motorer = grupper[0]["o"]
        for o in motorer:
            n = o.get("n") or "(utan namn)"
            f = o.get("f")
            if f not in DRIVMEDEL:
                F(i, f"{n}: f ska vara B, D, H, P eller E, är {f!r}")
                continue
            num = lambda k, lo, hi, kr=True: (isinstance(o.get(k), (int, float)) and lo <= o[k] <= hi) or (
                F(i, f"{n}: {k} = {o.get(k)!r} ligger utanför {lo}–{hi}") if (kr or o.get(k) is not None) else None)
            num("hp", 40, 1100); num("acc", 1.8, 22)
            if f in "BDH":
                num("c", 2.5, 20)
                if o.get("e") or o.get("r"):
                    F(i, f"{n}: e och r gäller bara elbilar och laddhybrider")
            if f == "P":
                num("c", .3, 12); num("e", 5, 40); num("elr", 15, 200); num("cs", 3.5, 14); num("g", 5, 250, False)
                if o.get("r"):
                    F(i, f"{n}: laddhybridens elräckvidd skrivs i elr, inte r")
                slut = o.get("to") or m.get("to")
                if (slut is None or slut >= 2026) and not o.get("g"):
                    F(i, f"{n}: g (CO2 i g/km från 2026) saknas för en laddhybrid som säljs 2026 eller senare")
                fore = 0
                for r in o.get("tid", []):
                    if not (len(r) in (5, 6) and r[0] > fore and .3 <= r[1] <= 12 and 5 <= r[2] <= 40 and 15 <= r[3] <= 200 and 3.5 <= r[4] <= 14 and r[1] < r[4]):
                        F(i, f"{n}: raden {r} i tid ska vara [till och med årsmodell, c, e, elr, cs] med stigande årsmodeller")
                    fore = r[0]
                if fore and slut and fore >= slut:
                    F(i, f"{n}: tid går till och med {fore}, men motorn slutade säljas {slut}")
            if f == "E":
                num("e", 10, 35); num("r", 80, 900)
                if o.get("c"):
                    F(i, f"{n}: en elbil har ingen bränsleförbrukning (c)")
            y, t2 = o.get("y"), o.get("to")
            if y is not None and not (isinstance(y, int) and fr <= y <= last):
                F(i, f"{n}: y = {y} ligger utanför modellens år {fr}–{last}")
            if t2 is not None and not (isinstance(t2, int) and fr <= t2 <= now):
                F(i, f"{n}: to = {t2} ligger utanför modellens år {fr}–{now}")
            if y is not None and t2 is not None and y > t2:
                F(i, f"{n}: y ({y}) är efter to ({t2})")
            if o.get("tr") not in (None, "A", "M"):
                F(i, f"{n}: tr = {o.get('tr')!r} ska vara \"A\" eller \"M\"")
            if o.get("dr") not in (None, "F", "R"):
                F(i, f"{n}: dr = {o.get('dr')!r} ska vara \"F\" eller \"R\"")
            pris = (m.get("p") or 0) + (o.get("p") or 0)
            if pris < 50000:
                F(i, f"{n}: nypriset blir {pris} kr")
            # priset mot Skatteverkets lista
            ref = o.get("skv")
            if ref:
                skv = skv or _skv_index()
                delar, belopp = [x.strip() for x in ref.split("|")], []
                for del_ in delar:
                    mm = re.fullmatch(r"(\d{4}) (.+)", del_)
                    priser = mm and skv.get((int(mm.group(1)), norm(m["b"]), namn(mm.group(2))))
                    if not mm or len(delar) > 2:
                        F(i, f"{n}: skv ska skrivas \"<år> <modellnamn i Skatteverkets lista>\" (eller två sådana med | emellan), är {ref!r}")
                    elif not priser:
                        F(i, f"{n}: raden {del_!r} finns inte i Skatteverkets lista för {m['b']} (sök med verktyg/nypriser.py)")
                    else:
                        belopp.append(priser)
                if len(belopp) == len(delar) == 1 and pris not in belopp[0]:
                    F(i, f"{n}: nypriset {pris} kr stämmer inte med Skatteverkets lista ({ref}: {', '.join(str(x) for x in sorted(belopp[0]))} kr)")
                if len(belopp) == len(delar) == 2 and not any(x - y == (o.get("p") or 0) for x in belopp[0] for y in belopp[1]):
                    F(i, f"{n}: pristillägget {o.get('p') or 0} kr stämmer inte med skillnaden i Skatteverkets lista ({ref}: {min(belopp[0]) - min(belopp[1])} kr)")
            elif any(x.get("skv") for x in motorer):
                F(i, f"{n}: skv saknas (modellens övriga motorer har prishänvisning)")
        # varje årsmodell ska ha minst en motor
        for y in range(max(fr, oldest), last + 1):
            if not any((o.get("y") or 0) <= y <= (o.get("to") or 9999) for o in motorer):
                F(i, f"årsmodell {y} har ingen motor (kontrollera y och to)")
        if not to and not any((o.get("to") or 9999) >= now for o in motorer):
            F(i, f"modellen säljs ny men ingen motor finns för årsmodell {now}: sätt to på modellen eller ta bort to på en motor")

    # annonsdata
    for i, mk in d["mkt"].items():
        if bara and i not in bara:
            continue
        m = by.get(i)
        if not m:
            F(i, "annonsdata (data/marknad) för en modell som inte finns")
            continue
        if not (isinstance(mk.get("k"), (int, float)) and .4 <= mk["k"] <= 2.2):
            F(i, f"annonsdata: k = {mk.get('k')!r} ligger utanför 0,4–2,2")
        if not (isinstance(mk.get("dep"), (int, float)) and .02 <= mk["dep"] <= .3):
            F(i, f"annonsdata: dep = {mk.get('dep')!r} ligger utanför 0,02–0,3")
        last = m.get("to") or now
        mn = {o["n"] for o in m["g"][0]["o"]}
        ar = [o[0] for o in mk.get("obs", [])]
        if len(ar) != len(set(ar)):
            F(i, "annonsdata: samma årsmodell finns flera gånger i obs")
        for o in mk.get("obs", []):
            if not (m["from"] <= o[0] <= last):
                V(i, f"annonsdata: årsmodell {o[0]} ligger utanför modellens år {m['from']}–{last}")
            if o[4] and not .03 <= o[4] <= 1.6:
                F(i, f"annonsdata: {o[0]} har prisandelen {o[4]} av nypriset")
        for nyckel in ("vr", "lo"):
            for y, e in (mk.get(nyckel) or {}).items():
                for motor in e:
                    if motor != "*" and motor not in mn:
                        F(i, f"annonsdata: {nyckel} {y} nämner motorn {motor!r} som inte finns i modellen")
        for y, e in (mk.get("rare") or {}).items():
            for motor in e:
                if motor not in mn:
                    F(i, f"annonsdata: rare {y} nämner motorn {motor!r} som inte finns i modellen")

    # leasing och foton
    for i, L in d["lease"].items():
        if bara and i not in bara:
            continue
        m = by.get(i)
        if not m:
            F(i, "leasingerbjudande (data/leasing.js) för en modell som inte finns")
            continue
        sel = L.get("sel") or []
        for gi, oi in enumerate(sel):
            if gi >= len(m["g"]) or oi >= len(m["g"][gi]["o"]):
                F(i, f"leasing: sel pekar på val {oi} i grupp {gi} som inte finns")
        if sel and sel[0] < len(m["g"][0]["o"]):
            o = m["g"][0]["o"][sel[0]]
            if (o.get("to") or 9999) < now or m.get("to"):
                V(i, f"leasing: erbjudandet gäller {o['n']}, som inte säljs ny årsmodell {now}")
    for i, ph in d["photo"].items():
        if bara and i not in bara:
            continue
        if i not in by:
            F(i, "foto (data/foton.js) för en modell som inte finns")
        elif FOTO.exists() and not all((FOTO / f"{i}{s}").exists() for s in (".jpg", "-s.jpg", "-m.png", "-ms.png")):
            F(i, "foto: bildfilerna saknas i bilkollen/img/foto/")

    # kalkylen ska gå att räkna för varje årsmodell och motor
    for e in d["err"]:
        fel.append("kalkylen kraschar: " + e)
    ny = {}
    for i, y, n, used, p, pnew, month, dep, resid, tax3, tax, mil in d["rows"]:
        if bara and i not in bara:
            continue
        if not used:
            ny[(i, n)] = p
        tag = f"{y} {n}"
        if not (p and p > 0 and month and month > 0) or month != month:
            F(i, f"{tag}: kalkylen ger pris {p} och månadskostnad {month}")
            continue
        if used and p > pnew:
            F(i, f"{tag}: begagnad kostar {p} kr, mer än nypriset {pnew} kr")
        if resid > p:
            F(i, f"{tag}: restvärdet {resid} kr är högre än inköpspriset {p} kr")
        if resid < .03 * p and y >= now - 12:
            V(i, f"{tag}: restvärdet efter fem år är bara {resid} kr av {p} kr")
        if month > 60000:
            V(i, f"{tag}: månadskostnaden är {month} kr")
    for i, y, n, used, p, *_ in d["rows"]:
        if used and (i, n) in ny and p >= ny[(i, n)] and not (bara and i not in bara):
            F(i, f"{y} {n}: begagnad kostar {p} kr, inte mindre än en ny ({ny[(i, n)]} kr)")
    return fel, varn


if __name__ == "__main__":
    bara = set(sys.argv[1:]) or None
    fel, varn = kontrollera(bara=bara)
    visa_varn = varn if bara or len(varn) <= 40 else varn[:40] + [f"… och {len(varn) - 40} varningar till"]
    for v in visa_varn:
        print("varning:", v)
    for f in fel:
        print("FEL:", f)
    print(f"{len(fel)} fel, {len(varn)} varningar")
    sys.exit(1 if fel else 0)
