"""Sätter ihop kalkylatorn: mallen kalkylator/bilkalkyl.html + datafilerna i data/ → app/bilkalkyl.html.

    python3 sammanfoga.py

bygg.py kör detta först. app/bilkalkyl.html är alltså en genererad fil: ändra i kalkylator/ (kod, texter, formler)
och data/ (bilar, annonsdata, leasing, foton, skatter och priser), aldrig i app/.

    data/modeller/<märke>.js   bilmodellerna, en fil per märke (formatet står i data/LÄSMIG.md)
    data/marknad.js            annonsdata per modell och årsmodell (MKT)
    data/leasing.js            privatleasingerbjudanden (LEASE, LEASE_TERMS)
    data/foton.js              fotograf, licens och filnamn för bilfotona (PHOTO)
"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
MALL = ROOT / "kalkylator" / "bilkalkyl.html"
DATA = ROOT / "data"
UT = ROOT / "app" / "bilkalkyl.html"

DELAR = {"MARKNAD": "marknad.js", "LEASING": "leasing.js", "FOTON": "foton.js"}


def modeller():
    """Alla märkesfiler efter varandra, i bokstavsordning."""
    return "".join(f.read_text(encoding="utf-8") for f in sorted((DATA / "modeller").glob("*.js")))


def text():
    out = MALL.read_text(encoding="utf-8")
    delar = dict({k: (DATA / f).read_text(encoding="utf-8").rstrip("\n") for k, f in DELAR.items()}, MODELLER=modeller().rstrip("\n"))
    for k, v in delar.items():
        mark = f"/*@@{k}@@*/"
        if out.count(mark) != 1:
            raise SystemExit(f"mallen ska ha exakt en {mark}, har {out.count(mark)}")
        out = out.replace(mark, v)
    return out


def skriv():
    """Skriver app/bilkalkyl.html om innehållet har ändrats. Returnerar texten."""
    out = text()
    UT.parent.mkdir(exist_ok=True)
    if not UT.exists() or UT.read_text(encoding="utf-8") != out:
        UT.write_text(out, encoding="utf-8")
    return out


if __name__ == "__main__":
    print(f"app/bilkalkyl.html: {len(skriv())} tecken")
