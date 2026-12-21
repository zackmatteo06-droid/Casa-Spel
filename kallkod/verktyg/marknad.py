"""Räknar fram annonsdata (MKT) för en modell: begagnatpris per årsmodell, värdeminskning och typiskt miltal.

    python3 verktyg/marknad.py bmw-x6 bmw-x7        # hämtar annonser, räknar och skriver in i data/marknad/<märke>.js
    python3 verktyg/marknad.py bmw-x6 --visa        # skriver bara ut resultatet
    python3 verktyg/marknad.py bmw-x6 --sidor 3     # fler annonser per årsmodell (25 per sida, standard 2 sidor)
    python3 verktyg/marknad.py --tunn               # räknar om k och dep för modeller med för få annonser (hämtar inget)

Modellen ska ha fältet au i data/modeller/<märke>.js: annonssidorna hos AutoUncle, t.ex. au:"BMW/X6".
Flera sidor skiljs med komma (au:"BMW/318,BMW/320,BMW/330e"). Efter semikolon kan annonserna filtreras på text i
annonsens rubrik: +ord kräver ordet, -ord utesluter det (au:"Kia/Ceed Sportswagon;-GT"). Sidnamnen ges av
python3 verktyg/annonser.py marke BMW.

Så räknas det:
 - Varje annons paras ihop med en av modellens motorer efter drivmedel, hästkrafter (inom 7 procent, minst 8 hk) och ord
   i annonsens rubrik (motorns namn, fyrhjulsdrift, växellåda). En hybridannons prövas först mot hybridmotorerna, även
   när annonsen anger bensinmotorns effekt i stället för systemeffekten. Annonser som inte passar någon motor, eller
   passar två motorer med olika pris lika bra, räknas inte.
 - Prisandel = annonspris / nypris för samma version (modellens p + motorns p + utrustningsnivåns p när nivån står i
   rubriken). Per årsmodell används medianen.
   Har årsmodellen minst 5 Blocket-annonser används bara de (som i övrig annonsdata), annars alla svenska annonser.
 - k och dep anpassas till prisandelarna för begagnade årsmodeller (ålder 1 år och uppåt, vägt med roten ur antalet
   annonser) med samma värdekurva som kalkylatorn. Få annonser dras mot standardvärdet (MKT_DEF i kalkylatorn).
 - mf = modellens miltal jämfört med det typiska för åldern (årsmodeller som är minst två år, dras mot 1 när
   annonserna är få).
"""
import argparse, datetime, json, math, pathlib, re, statistics, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import _data  # noqa: E402
import annonser as A  # noqa: E402

ROOT = _data.ROOT


def val(dep, a):
    """Kalkylatorns värdekurva (val i kalkylator/bilkalkyl.html) för en bil som kostar 1 som ny."""
    v = 1.0
    for i in range(a):
        v *= 1 - dep * (1.25 if i == 0 else 1) * max(.72, 1 - .05 * i)
    return v


def standard(m, d):
    """Standardvärden (k, dep) för en modell utan tillräcklig annonsdata, som mktDef i kalkylatorn."""
    D = d["mktDef"]
    el = m["g"][0]["o"][0]["f"] == "E"
    return (D["kE"] if el else D["k"]), round(m["dep"] * (D["rE"] if el else D["r"]) * 400) / 400


AWD_ORD = ("awd", "xdrive", "4matic", "quattro", "4x4", "4motion", "4wd", "e-four", "all4", "twin motor", "dual motor", "allrad", "fyrhjul")
ALLMANNA = {"laddhybrid", "hybrid", "mild", "kwh", "hk", "el", "bensin", "diesel", "automat", "manuell", "aut", "man", "awd", "och", "med",
            "tronic", "tiptronic", "steptronic", "multitronic", "geartronic", "powershift", "dsg", "dct", "edc", "cvt", "pdk"}
VAXEL_AUTO = re.compile(r"automat|\bdsg\b|\bdct\b|s tronic|tiptronic|steptronic|multitronic|\bcvt\b|\beat\d?\b|\bedc\b|\bpdk\b|geartronic|powershift")


def _ord(namn):
    """Motorns kännetecknande ord: 'T6 AWD laddhybrid 350' → {'t6', '350'}. Det som står inom parentes (årtal, räckvidd) räknas inte."""
    namn = re.sub(r"\([^)]*\)", " ", namn.lower())
    return {w for w in re.findall(r"[a-zåäö0-9.+]+", namn) if w not in ALLMANNA and len(w) >= 2}


# drivmedlet i annonsen → motorernas drivmedel i den ordning de prövas
ORDNING = {"Diesel": "D", "Bensin": "BH", "Etanol (E85)": "B", "Elbil": "E", "El/Bensin": "PHB", "Hybrid": "HPB", "El/Diesel": "PD", "": ""}
MILD = ("mhev", "mild", "48v", "48 v")


def _finns(w, text):
    """Står ordet w i annonstexten? Som eget ord ("de" ska inte hittas i "mercedes"), eller för längre ord även hopskrivet ("300e" i "300 e")."""
    return bool(re.search(r"(?<![a-zåäö0-9])" + re.escape(w) + r"(?![a-zåäö0-9])", text)) or (len(w) >= 4 and w in text.replace(" ", ""))


def _valj(x, kand, text):
    """Den av motorerna i kand som bäst passar annonsen (hästkrafter inom 7 procent, sedan ord i rubriken), eller None."""
    if x["hk"]:
        nara = [o for o in kand if abs(o["hp"] - x["hk"]) <= max(8, .07 * o["hp"])]
        if not nara:
            # ensam motor med det drivmedlet: effekten kan vara angiven på annat sätt, inom 12 procent
            o = min(kand, key=lambda o: abs(o["hp"] - x["hk"]))
            ensam = sum(1 for c in kand if c["f"] == o["f"]) == 1 and x["drivmedel"] != ""
            return o if ensam and abs(o["hp"] - x["hk"]) <= .12 * o["hp"] else None
    else:
        if not x["drivmedel"]:
            return None
        nara = list(kand)
    fyr = any(w in text for w in AWD_ORD)
    def poang(o):
        namn = o["n"].lower()
        # ord ur motorns namn som står i rubriken, vägda med ordets längd ("extended range" väger tyngre än "single motor")
        p = sum(len(w) for w in _ord(o["n"]) if w != str(o.get("hp")) and _finns(w, text)) / 4
        p += 1 if bool(o.get("awd")) == fyr else 0
        vx = "M" if "manuell" in namn else "A" if VAXEL_AUTO.search(namn) else o.get("tr")
        if vx and x["vaxel"]:
            p += 1 if (vx == "A") == (x["vaxel"] == "Automat") else -1
        return (p, -abs(o["hp"] - x["hk"]) if x["hk"] else 0)
    nara.sort(key=poang, reverse=True)
    if len(nara) > 1 and poang(nara[0]) == poang(nara[1]):
        if abs((nara[0].get("p") or 0) - (nara[1].get("p") or 0)) > 15000:
            return None  # två motorer passar lika bra och kostar olika: annonsen räknas inte
    return nara[0]


def para(x, motorer, ar):
    """Motorn som annonsen x gäller, eller None om ingen passar eller flera passar lika bra."""
    ordning = ORDNING.get(x["drivmedel"])
    if ordning is None:
        return None
    finns = [o for o in motorer if (o.get("y") or 0) <= ar <= (o.get("to") or 9999)]
    text = (x["titel"] + " " + x["version"]).lower()
    if not ordning:  # drivmedlet står inte i annonsen: alla motorer prövas tillsammans
        return _valj(x, finns, text) if finns else None
    hybridannons = x["drivmedel"] in ("Hybrid", "El/Bensin", "El/Diesel") and not any(w in text for w in MILD)
    for f in ordning:
        kand = [o for o in finns if o["f"] == f]
        if not kand:
            continue
        o = _valj(x, kand, text)
        if o:
            return o
        if hybridannons and f in "HP" and x["hk"]:
            # hybrider annonseras ofta med bensinmotorns effekt i stället för systemeffekten (68–107 procent av den):
            # passar precis en hybridmotor är det den, och annonsen får då inte räknas som en bensinbil med samma hästkrafter
            inom = [o for o in kand if .68 * o["hp"] <= x["hk"] <= 1.07 * o["hp"]]
            if len(inom) == 1:
                return inom[0]
            if inom:
                return None
    return None


def utrustning(m, x):
    """Pristillägget för annonsens utrustningsnivå (gruppen Utrustning), 0 om nivån inte går att läsa ut."""
    g = next((g for g in m["g"][1:] if g.get("k") == "Utrustning"), None)
    if not g:
        return 0
    text = (x["titel"] + " " + x["version"]).lower()
    basta = None
    for o in g["o"]:
        monster = r"(?<![a-zåäö0-9])" + r"[\s-]?".join(re.escape(w) for w in o["n"].lower().split()) + r"(?![a-zåäö0-9])"
        if len(o["n"]) >= 2 and re.search(monster, text) and (basta is None or (o.get("p") or 0) > (basta.get("p") or 0)):
            basta = o
    return (basta.get("p") or 0) if basta else (g["o"][0].get("p") or 0)


def hamta(m, d, sidor=2):
    """Alla annonser för modellens årsmodeller: [(annons, motor)]."""
    au = m.get("au")
    if not au:
        raise SystemExit(f"{m['id']}: fältet au saknas (annonssidorna hos AutoUncle, t.ex. au:\"BMW/X6\")")
    delar = [s.strip() for s in au.split(";")]
    sidnamn = [s.strip() for s in delar[0].split(",") if s.strip()]
    plus = [s[1:].lower() for s in delar[1:] if s.startswith("+")]
    minus = [s[1:].lower() for s in delar[1:] if s.startswith("-")]
    fr, till = max(m["from"], d["oldest"]), min(m.get("to") or d["adYear"], d["adYear"])
    motorer, ut, sedda = m["g"][0]["o"], [], set()
    for sida in sidnamn:
        try:
            res = A.modell(sida, (fr, till), sidor)
        except RuntimeError as e:
            print(f"  {sida}: {e}", file=sys.stderr)
            continue
        for x in res["annonser"]:
            if x["id"] in sedda or not (fr <= x["year"] <= till):
                continue
            sedda.add(x["id"])
            text = (x["titel"] + " " + x["version"]).lower()
            if (plus and not any(p in text for p in plus)) or any(q in text for q in minus):
                continue
            ut.append((x, para(x, motorer, x["year"])))
    return ut


def anpassa(punkter, k0, dep0, celler=()):
    """(k, dep) ur [(ålder, prisandel, antal annonser)] för begagnade årsmodeller.

    celler = [(drivmedel, ålder, prisandel, antal)] med minst 3 annonser. Finns det tillräckligt med annonser bestäms takten (dep)
    ur hur varje drivmedel för sig faller med åldern. Annars ger ett ändrat motorutbud fel takt: kommer det till exempel en elversion
    som tappat mycket, eller försvinner dieseln, ser hela modellen ut att falla långsammare eller snabbare med åldern än någon enskild
    bil gör. Nivån (k) räknas sedan ur årsmodellernas gemensamma prisandelar.
    """
    pts = [(a, math.log(r), math.sqrt(n)) for a, r, n in punkter if a >= 1 and r > 0]
    n_tot = sum(n for a, r, n in punkter if a >= 1)
    if len({a for a, _, _ in pts}) < 2 or n_tot < 8:
        if pts:  # en enda årsmodell: standardtakten, och nivån från annonserna vägd mot standardnivån
            a, lr, _ = max(pts, key=lambda p: p[2])
            w = n_tot / (n_tot + 10)
            return math.exp(w * (lr - math.log(val(dep0, a))) + (1 - w) * math.log(k0)), dep0
        return k0, dep0
    sw = sum(w for _, _, w in pts)
    niva = lambda dep: min(math.log(2.0), max(math.log(.5), sum(w * (lr - math.log(val(dep, a))) for a, lr, w in pts) / sw))
    grupper = {}
    for namn, a, r, n in celler:
        if a >= 1 and r > 0:
            grupper.setdefault(namn, []).append((a, math.log(r), math.sqrt(n), n))
    grupper = [g for g in grupper.values() if len({a for a, *_ in g}) >= 2]
    per_drivmedel = sum(len(g) - 1 for g in grupper) >= 3 and sum(n for g in grupper for *_, n in g) >= 25
    best = None
    for i in range(12, 101):
        dep = i * .0025
        if per_drivmedel:
            err = 0
            for g in grupper:
                gw = sum(w for _, _, w, _ in g)
                lk = sum(w * (lr - math.log(val(dep, a))) for a, lr, w, _ in g) / gw
                err += sum(w * (lr - lk - math.log(val(dep, a))) ** 2 for a, lr, w, _ in g)
        else:
            lk = niva(dep)
            err = sum(w * (lr - lk - math.log(val(dep, a))) ** 2 for a, lr, w in pts)
        err += .05 * math.log(dep / dep0) ** 2  # få punkter dras mot standardtakten
        if best is None or err < best[0]:
            best = (err, dep)
    return math.exp(niva(best[1])), best[1]


def rakna(m, d, par):
    """MKT-posten för modellen ur [(annons, motor)]."""
    now, ad, mil_age = d["now"], d["adYear"], d["milAge"]
    mil_typ = lambda a: mil_age[a] if a < len(mil_age) else mil_age[-1] + 1300 * (a - len(mil_age) + 1)
    motorer = m["g"][0]["o"]
    per = {}
    for x, o in par:
        if not o:
            continue
        r = x["pris"] / (m["p"] + (o.get("p") or 0) + utrustning(m, x))
        if .03 <= r <= 1.5 and x["pris"] >= 5000:
            per.setdefault(x["year"], []).append((x, o, r))
    obs, vr, rare, punkter, celler, milkv, bl_ar, alla_ar = [], {}, {}, [], [], [], 0, 0
    for y in sorted(per, reverse=True):
        bl = [t for t in per[y] if t[0]["kalla"] == "Blocket"]
        use, flagga = (bl, 1) if len(bl) >= 5 else (per[y], 0)
        if len(use) < 2:
            continue
        n = len(use)
        mil = [t[0]["mil"] for t in use if t[0]["mil"] > 0]
        mmil = int(round(statistics.median(mil) / 100) * 100) if mil else 0
        ratio = round(statistics.median(t[2] for t in use), 4)
        obs.append([y, int(round(statistics.median(t[0]["pris"] for t in use) / 100) * 100), n, mmil, ratio, flagga])
        alla_ar += 1
        bl_ar += flagga
        a = max(0, ad - y)
        punkter.append((a, ratio, n))
        if a >= 2 and mmil:  # ettåringar är ofta demobilar med låga miltal
            milkv.append((mmil / mil_typ(a), n))
        per_motor = {}
        for _, o, r in use:
            per_motor.setdefault(o["n"], []).append(r)
        e = {k: [round(statistics.median(v), 4), len(v)] for k, v in per_motor.items() if len(v) >= 3}
        per_drivmedel = {}
        for _, o, r in use:
            per_drivmedel.setdefault(o["f"], []).append(r)
        celler += [(f, a, statistics.median(v), len(v)) for f, v in per_drivmedel.items() if len(v) >= 3]
        if e:
            vr[str(y)] = e
        if n >= 15 and y < now:
            ovanliga = [o["n"] for o in motorer if (o.get("y") or 0) <= y <= (o.get("to") or 9999) and len(per_motor.get(o["n"], [])) < .05 * n]
            finns = [o for o in motorer if (o.get("y") or 0) <= y <= (o.get("to") or 9999)]
            if ovanliga and len(ovanliga) < len(finns):
                rare[str(y)] = ovanliga
    # vad nya, okörda bilar annonseras för jämfört med listpriset för samma version
    nya = [r for y in per if y >= ad for x, o, r in per[y] if x["mil"] <= 150]
    k0, dep0 = standard(m, d)
    k, dep = anpassa(punkter, k0, dep0, celler)
    mf = 1.0
    if milkv:
        # annonsernas miltal delat med det typiska för åldern, summerat över årsmodellerna; få annonser dras mot 1
        tot = sum(n for _, n in milkv)
        kvot = sum(v * n for v, n in milkv) / tot
        mf = min(1.6, max(.5, 1 + (kvot - 1) * tot / (tot + 30)))
    post = {"k": round(k, 3), "dep": round(dep, 4), "mf": round(mf, 2),
            "src": "bl" if alla_ar and bl_ar == alla_ar else "bl+aum" if bl_ar else "aum", "dat": datetime.date.today().strftime("%Y-%m"),
            "ads": sum(o[2] for o in obs), "obs": obs}
    if len(nya) >= 4:
        post["nk"], post["nads"] = round(statistics.median(nya), 3), len(nya)
    if rare:
        post["rare"] = rare
    if vr:
        post["vr"] = vr
    return post


def js(v, topp=False):
    """JavaScript-literal i samma stil som övriga datafiler."""
    if isinstance(v, dict):
        nyckel = (lambda k: k) if topp else (lambda k: json.dumps(k, ensure_ascii=False))
        return "{" + ",".join(f"{nyckel(k)}:{js(x)}" for k, x in v.items()) + "}"
    if isinstance(v, list):
        return "[" + ",".join(js(x) for x in v) + "]"
    return json.dumps(v, ensure_ascii=False)


def skriv_in(model_id, post):
    """Lägger in eller byter ut modellens rad i data/marknad/<märke>.js."""
    f = ROOT / "data" / "marknad" / (_data.markesfil(model_id) + ".js")
    rad = f' "{model_id}":{js(post, topp=True)},'
    rader = f.read_text(encoding="utf-8").split("\n") if f.exists() else []
    start = f' "{model_id}":{{'
    i = next((i for i, l in enumerate(rader) if l.startswith(start)), None)
    if i is None:
        rader = [l for l in rader if l.strip()] + [rad]
    else:
        rader[i] = rad
    f.write_text("\n".join(l for l in rader if l.strip()) + "\n", encoding="utf-8")


def visa(m, post, par=None):
    print(f"{m['id']}: k {post['k']}, dep {post['dep']}, mf {post['mf']}, {post['ads']} annonser, källa {post['src']}")
    for y, pris, n, mil, r, b in post["obs"]:
        print(f"  {y}: {n:>3} annonser  median {pris:>9,} kr  {mil:>6,} mil  {r * 100:5.1f} % av nypriset  {'Blocket' if b else 'alla'}".replace(",", " "))
    if par is not None:
        utan = [x for x, o in par if not o]
        if utan:
            grupper = {}
            for x in utan:
                grupper[(x["drivmedel"], x["hk"])] = grupper.get((x["drivmedel"], x["hk"]), 0) + 1
            topp = ", ".join(f"{f or '?'} {hk} hk × {n}" for (f, hk), n in sorted(grupper.items(), key=lambda kv: -kv[1])[:8])
            print(f"  {len(utan)} av {len(par)} annonser passade ingen motor: {topp}")
        vaxel = {}
        for x, o in par:
            if o and x["vaxel"]:
                vaxel.setdefault(o["n"], {}).setdefault(x["vaxel"], 0)
                vaxel[o["n"]][x["vaxel"]] += 1
        for n, v in vaxel.items():
            print(f"  växellåda {n}: " + ", ".join(f"{k} {c}" for k, c in sorted(v.items(), key=lambda kv: -kv[1])))


def tunna(d):
    """Modeller med för få annonser för en egen anpassning: k och dep enligt standardvärdena."""
    by = {m["id"]: m for m in d["models"]}
    for i, mk in d["mkt"].items():
        m = by[i]
        punkter = [(max(0, d["adYear"] - o[0]), o[4], o[2] or 3) for o in mk.get("obs", []) if o[4]]
        beg = [p for p in punkter if p[0] >= 1]
        if len({p[0] for p in beg}) >= 2 and sum(p[2] for p in beg) >= 8:
            continue
        k, dep = anpassa(punkter, *standard(m, d))
        ny = dict(mk, k=round(k, 3), dep=round(dep, 4))
        print(f"{i}: k {mk['k']} → {ny['k']}, dep {mk['dep']} → {ny['dep']} ({len(beg)} begagnade årsmodeller med annonser)")
        skriv_in(i, ny)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("modeller", nargs="*")
    ap.add_argument("--visa", action="store_true", help="skriv bara ut, ändra inga filer")
    ap.add_argument("--sidor", type=int, default=2)
    ap.add_argument("--tunn", action="store_true")
    a = ap.parse_args()
    d = _data.ladda()
    if a.tunn:
        tunna(d)
        sys.exit()
    by = {m["id"]: m for m in d["models"]}
    for i in a.modeller:
        if i not in by:
            raise SystemExit(f"modellen {i} finns inte i data/modeller/")
        par = hamta(by[i], d, a.sidor)
        post = rakna(by[i], d, par)
        visa(by[i], post, par)
        if not a.visa:
            if post["obs"]:
                skriv_in(i, post)
            else:
                print("  inga annonser att räkna på: inget skrivs (modellen räknas med standardvärdena)")
