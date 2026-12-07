"""Kopierar den byggda webbplatsen (app/) till en lokal kopia av Lovable-projektets GitHub-repo, som publiceras på cardep.se.

    python3 bygg.py
    python3 publicera_lovable.py ../../cardep-lovable

Lovable-projektet serverar sidorna som de är: alla .html-filer ligger i src/site/ (samma sökvägar som i app/), och allt
annat (bilder, ikoner, typsnitt, css, js, sitemap) ligger i public/. Sidor och filer som inte längre finns i app/ tas bort,
så borttagna sidor försvinner också från webbplatsen. Lovables egen kod (src/routes, package.json m.m.) rörs inte.
Sedan återstår att committa och pusha repot och klicka Publish i Lovable.

Ändra aldrig sidorna direkt i Lovable: för in ändringen i källkoden här i stället, annars skrivs den över nästa gång.
"""
import argparse, filecmp, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent
APP = ROOT / "app"
SKIP = {"bilkalkyl.html"}                   # källfilen; de byggda sidorna räcker
SKIP_PREFIX = ("assets/_",)                 # tillfälliga testfiler


def files(base):
    for p in sorted(base.rglob("*")):
        if p.is_file() and p.name != ".DS_Store":
            yield p.relative_to(base).as_posix()


def sync(src_files, dest, label):
    copied = removed = 0
    for f in src_files:
        s, d = APP / f, dest / f
        if d.exists() and filecmp.cmp(s, d, shallow=False):
            continue
        d.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(s, d); copied += 1
    keep = set(src_files)
    for f in list(files(dest)):
        if f not in keep:
            (dest / f).unlink(); removed += 1
    for d in sorted((p for p in dest.rglob("*") if p.is_dir()), key=lambda p: -len(p.parts)):
        if not any(d.iterdir()): d.rmdir()
    print(f"{label}: {len(src_files)} filer, {copied} nya eller ändrade, {removed} borttagna")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("repo", help="sökväg till den lokala kopian av Lovable-projektets repo")
    a = ap.parse_args()
    repo = pathlib.Path(a.repo).resolve()
    if not (repo / ".git").exists() or not (repo / "src" / "routes").is_dir():
        sys.exit(f"{repo} ser inte ut som Lovable-projektets repo")
    if not (APP / "index.html").exists():
        sys.exit("kör python3 bygg.py först")
    want = [f for f in files(APP) if f not in SKIP and not f.startswith(SKIP_PREFIX)]
    sync([f for f in want if f.endswith(".html")], repo / "src" / "site", "src/site (sidor)")
    sync([f for f in want if not f.endswith(".html")], repo / "public", "public (bilder, css, js m.m.)")
    print("Committa och pusha repot, och klicka sedan Publish i Lovable.")


if __name__ == "__main__":
    main()
