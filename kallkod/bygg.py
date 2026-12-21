"""Bygger hela webbplatsen i app/ från kalkylator/bilkalkyl.html och data/ (som sammanfoga.py sätter ihop till app/bilkalkyl.html):

    app/index.html, app/en/index.html   kalkylatorn på svenska och engelska
    app/bil/<modell>/, app/en/cars/...  en sida per bilmodell (månadskostnad, begagnatpriser, motorer, vanliga fel)
    app/bil/, app/topplistor/, app/leasing/, app/metod/, app/om/, app/integritet/, app/villkor/, app/bildkallor/ (och engelska motsvarigheter)
    app/404.html, sitemap.xml, robots.txt, manifest.webmanifest, sw.js, assets/site.js
    katalog.txt                         chattens underlag om alla bilar (läses av server.py)

    python3 bygg.py

Modellsidorna räknas med appens egen kalkyl via macOS inbyggda JavaScript (osascript). Utan macOS byggs allt utom
modellsidorna och topplistorna. Adressen, chattens adress och kontaktlänken står i sajt.json.
"""
import json, pathlib, re, shutil, subprocess, sys

import sammanfoga
from sajt import data as sdata, sidor
from sajt.sidor import APP, P, SITE, CFG, T, esc, rel, head_common, csp, script_hashes, chat_origin, crumbs_ld

src = sammanfoga.skriv()                             # mallen + data/ → app/bilkalkyl.html
assert 'const LANG_DEFAULT="sv";' in src
cut = src.index("</style>") + len("</style>")        # första <style> i <head>, resten i <body>

BASE_STYLE = ('<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
              'body{margin:0;font-size:14px}img{max-width:100%}[hidden]{display:none!important}</style>')
NAV_STYLE = ('<style>.hnav{display:flex;align-items:center;gap:18px;margin:0 auto 0 28px;font-size:.9rem}'
             '.hnav a{color:var(--ink);text-decoration:none;font-weight:500}.hnav a:hover{color:var(--accent);text-decoration:underline}'
             '@media (max-width:900px){.topbar .shell{flex-wrap:wrap;row-gap:6px}.topbar .tright{flex:1 1 0}.hnav{order:3;flex:1 0 100%;margin:0;gap:18px;overflow-x:auto;white-space:nowrap;'
             'scrollbar-width:none;padding:1px 0 2px;font-size:.88rem}.hnav::-webkit-scrollbar{display:none}}'
             '.fnav{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 14px;font-size:.88rem}.fnav a{color:var(--muted)}'
             '.nojs{max-width:640px;margin:24px auto;padding:0 16px}'
             '.guide .shell{padding:16px 0 44px;border-top:1px solid var(--line);margin-top:28px}.guide h2{font:700 1.3rem/1.2 var(--f-display);letter-spacing:-.01em;margin:28px 0 8px}'
             '.guide p{margin:0;color:var(--muted);max-width:70ch}.guide a{color:var(--accent)}'
             # privatleasing direkt på startsidan
             '.lz .shell{padding-top:18px}.lz-box{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px 14px}'
             '.lz-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin-bottom:12px}'
             '.lz-k{margin:0 0 2px;font:600 .7rem var(--f-body);letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}'
             '.lz h2{margin:0;font:800 1.25rem/1.2 var(--f-display);letter-spacing:-.01em}.lz-head p{margin:5px 0 0;color:var(--muted);font-size:.9rem;max-width:72ch}'
             '.lz-all{display:inline-flex;align-items:center;gap:6px;background:var(--accent);color:var(--accent-ink);font-weight:700;font-size:.9rem;padding:9px 16px;border-radius:999px;text-decoration:none;white-space:nowrap}'
             '.lz-all:hover{filter:brightness(1.08)}'
             '.lz-list{list-style:none;margin:0 -18px;padding:2px 18px 6px;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(178px,196px);gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 18px;scrollbar-width:thin}'
             '.lz-list li{scroll-snap-align:start;display:flex}'
             '.lz-list a{flex:1;display:flex;flex-direction:column;gap:2px;padding:8px 10px 10px;border:1px solid var(--line);border-radius:12px;color:var(--ink);text-decoration:none;background:var(--surface)}'
             '.lz-list a:hover{border-color:var(--accent)}'
             '.lz-pic{display:flex;align-items:center;justify-content:center;aspect-ratio:16/10;margin-bottom:4px;border-radius:8px;background:linear-gradient(180deg,var(--tile-hi),var(--tile));overflow:hidden}'
             '.lz-pic img{width:100%;height:100%;object-fit:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}'
             '.lz-n{font:700 .92rem/1.25 var(--f-display)}.lz-f{font-size:.82rem;color:var(--muted);margin-bottom:7px}'
             '.lz-v{margin-top:auto;display:flex;flex-direction:column;font-size:.75rem;line-height:1.35;padding:6px 9px;border-radius:9px;background:var(--bg);color:var(--muted)}'
             '.lz-v b{font-size:.82rem;color:var(--ink)}.lz-v.win{background:var(--good-soft);color:var(--good)}.lz-v.win b{color:var(--good)}'
             '@media (min-width:1100px){.lz-list{grid-auto-flow:row;grid-template-columns:repeat(6,minmax(0,1fr));overflow:visible;margin:0;padding:2px 0 4px}.lz-list li:nth-child(n+7){display:none}}'
             '@media (max-width:620px){.lz-box{padding:14px 14px 12px}.lz-list{margin:0 -14px;padding:2px 14px 6px;scroll-padding:0 14px;grid-auto-columns:46%}.lz-v{font-size:.72rem;padding:5px 8px}.lz h2{font-size:1.12rem}.lz-all{padding:8px 14px}}'
             '</style>')

MONTHS_SV = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"]


def guide_sv(data):
    """Kort guide under kalkylatorn för sökningar som 'vad kostar en bil i månaden'; exemplen räknas med samma data som topplistorna."""
    if not data:
        return ""
    year = data["now"] - 3
    ex = []
    for mid in ("fiat-500e", "toyota-yaris"):
        m = next((m for m in data["models"] if m["id"] == mid), None)
        r = m and next((r for r in m["rows"] if r["year"] == year and not r.get("thin")), None)
        if r:
            ex.append((m, r))
    if len(ex) < 2:
        return ""
    y, mo = CFG["annonsdata"].split("-")
    ads = f"{MONTHS_SV[int(mo) - 1]} {y}"
    fuel = data["fuel"]["updated"]
    sc = data["scenario"]
    names = [esc(sidor.full_name(m, "sv")) for m, _ in ex]
    costs = [sidor.kr(r["month"], "sv") for _, r in ex]
    return (f'<section class="guide gut" aria-labelledby="bilkostnad-guide">\n  <div class="shell">\n'
            f'    <h2 id="bilkostnad-guide">Vad kostar det att äga en bil?</h2>\n'
            '    <p>Inköpspriset är inte samma sak som bilens månadskostnad. Värdeminskningen är skillnaden mellan vad du betalar och vad du får tillbaka när du säljer bilen, fördelad över tiden du äger den. Till det kommer drivmedel eller el, försäkring, fordonsskatt, service och reparationer. Parkering, trängselskatt och din egen finansiering kan innebära ytterligare utgifter.</p>\n'
            '    <h2>Vad kostar en begagnad bil i månaden?</h2>\n'
            f'    <p>I CarDeps <a href="topplistor/">topplistor över billigaste bilarna att äga</a> beräknas en {names[0]} från {year} till {costs[0]} per månad och en {names[1]} från {year} till {costs[1]} per månad. '
            f'Exemplen gäller {sc["years"]} års ägande och {sidor.nf(sc["mil"], "sv")} mil per år, med annonsdata från {ads} och bränslepriser från {fuel}. De inkluderar värdeminskning, drivmedel, service och reparationer, försäkring och fordonsskatt; andra utgifter kan tillkomma.</p>\n'
            '    <h2>Vilken bil är billigast att äga?</h2>\n'
            f'    <p>Det beror på bilens ålder, utförande, din körsträcka och hur länge du behåller den. Jämför <a href="bil/{ex[0][0]["id"]}/">{names[0]}</a> och <a href="bil/{ex[1][0]["id"]}/">{names[1]}</a> '
            '    eller se <a href="topplistor/">de billigaste SUV:arna, kombibilarna, elbilarna och nya bilarna</a>. Läs <a href="metod/">hur bilkostnaden beräknas och vilka källor som används</a> innan du väljer bil.</p>\n'
            '  </div>\n</section>\n')


LZ = {"sv": {"k": "Privatleasing", "h": "Leasa eller köpa ny bil?",
              "p": lambda n, nl, d: f"Märkenas privatleasing för {n} nya bilar jämfört med att köpa samma bil. Leasa är billigast för {nl} av dem, allt inräknat, vid {d} per år.",
              "all": lambda n: f"Alla {n} leasingbilar", "fee": lambda v: f"från {v}/mån",
              "L": lambda v: ("Leasa billigast", f"{v}/mån mindre"), "B": lambda v: ("Köpa billigast", f"{v}/mån mindre"), "S": ("Ungefär lika", "under 100 kr/mån skillnad"), "aria": "Billigaste privatleasingen"},
      "en": {"k": "Private leasing", "h": "Lease or buy a new car?",
              "p": lambda n, nl, d: f"The brands' private lease offers for {n} new cars compared with buying the same car. Leasing is cheaper for {nl} of them, all costs included, at {d} a year.",
              "all": lambda n: f"All {n} lease cars", "fee": lambda v: f"from {v}/mo",
              "L": lambda v: ("Leasing cheaper", f"{v}/mo less"), "B": lambda v: ("Buying cheaper", f"{v}/mo less"), "S": ("About the same", "under SEK 100/mo apart"), "aria": "Cheapest private leases"}}


def lease_teaser(data, lang, n_cars=12):
    """Privatleasing direkt under rubriken på startsidan: de lägsta leasingavgifterna och om det är billigare att leasa eller köpa samma bil ny."""
    ms = [m for m in (data or {}).get("models", []) if m.get("lease")]
    if not ms:
        return ""
    L, path = LZ[lang], P["home"][lang]
    k = lambda v: sidor.kr(v, lang)
    nl = sum(1 for m in ms if sidor.lease_diff(m["lease"]) <= -100)
    items = []
    for m in sorted(ms, key=lambda m: (m["lease"]["fee"], sidor.lease_diff(m["lease"])))[:n_cars]:
        c, d = m["lease"], sidor.lease_diff(m["lease"])
        cls, v = ("", L["S"]) if abs(d) < 100 else (" win", L["L"](k(-d))) if d < 0 else ("", L["B"](k(d)))
        items.append(f'      <li><a href="{rel(path, sidor.car_path(m["id"], lang))}#leasa"><span class="lz-pic">{sidor.car_img(path, m, lang)}</span>'
                     f'<span class="lz-n">{esc(sidor.full_name(m, lang))}</span><span class="lz-f">{L["fee"](k(c["fee"]))}</span><span class="lz-v{cls}"><b>{v[0]}</b>{v[1]}</span></a></li>\n')
    return (f'<section class="lz gut" aria-labelledby="lz-h">\n  <div class="shell"><div class="lz-box">\n'
            f'    <div class="lz-head"><div><p class="lz-k">{L["k"]}</p><h2 id="lz-h">{L["h"]}</h2><p>{esc(L["p"](len(ms), nl, sidor.dist(data["lease"]["mil"], lang)))}</p></div>'
            f'<a class="lz-all" href="{rel(path, P["lease"][lang])}">{L["all"](len(ms))} →</a></div>\n'
            f'    <ul class="lz-list" aria-label="{L["aria"]}">\n' + "".join(items) + '    </ul>\n  </div></div>\n</section>\n')


def app_page(lang, i18n=None, data=None):
    path, alt = P["home"][lang], P["home"]["en" if lang == "sv" else "sv"]
    t = T[lang]
    title = {"sv": "Vad kostar en bil i månaden? Räkna och jämför | CarDep", "en": "What does a car cost per month? Calculate and compare | CarDep"}[lang]
    desc = t["siteDesc"]
    code = src if lang == "sv" else src.replace('const LANG_DEFAULT="sv";', 'const LANG_DEFAULT="en";')
    head_src, body_src = code[:cut], code[cut:]
    if lang == "en" and i18n:
        # fasta texter (data-t) på engelska redan i HTML-koden, för sökmotorer och innan skriptet har körts
        def tr(m):
            k = m.group(3)
            return m.group(1) + (esc(i18n[k]) if k in i18n and "<" not in i18n[k] else m.group(4)) + m.group(5)
        body_src = re.sub(r'(<(\w+)\b[^>]*\bdata-t="(\w+)"[^>]*>)([^<]*)(</\2>)', tr, body_src)
        body_src = body_src.replace('<output id="yearsOut" for="years">5 år</output>', '<output id="yearsOut" for="years">5 years</output>', 1)
    # typsnitten ligger lokalt (inga anrop till Google), titeln och artefaktens meta-tagg ersätts
    head_src = re.sub(r'<link rel="preconnect"[^>]*>\n?', "", head_src)
    head_src = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>\n?', "", head_src)
    head_src = re.sub(r"<title>.*?</title>\n?", "", head_src, count=1)
    head_src = re.sub(r'<meta name="claude:[^>]*>\n?', "", head_src)
    page_cfg = {"lang": lang, "alt": rel(path, alt), "img": rel(path, "img/bilar/"), "cars": rel(path, P["cars"][lang]),
                "chat": CFG.get("chatt_url") or None, "title": title}
    ld = [{"@type": "WebSite", "name": "CarDep", "url": SITE, "inLanguage": lang, "description": desc},
          {"@type": "WebApplication", "name": "CarDep", "url": SITE + path, "applicationCategory": "FinanceApplication",
           "operatingSystem": "Alla" if lang == "sv" else "Any", "inLanguage": lang, "description": desc,
           "offers": {"@type": "Offer", "price": "0", "priceCurrency": "SEK"}},
          {"@type": "Organization", "name": "CarDep", "url": SITE, "logo": SITE + "icon-512.png"}]
    og = "og/cardep.png" if lang == "sv" else "og/cardep-en.png"
    head = head_common(path, lang, title, desc, alt, og,
                       extra=(f'<link rel="stylesheet" href="{rel(path, "assets/fonts.css")}">\n'
                              f'<meta http-equiv="Content-Security-Policy" content="__CSP__">\n'
                              f'<script type="application/json" id="bk-page">{json.dumps(page_cfg, ensure_ascii=False)}</script>\n'
                              f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": ld}, ensure_ascii=False)}</script>\n'
                              f'<script src="{rel(path, "assets/site.js")}" defer></script>\n{BASE_STYLE}\n{NAV_STYLE}'))
    # meny i toppen och länkar i sidfoten
    hnav = "".join(f'<a href="{rel(path, P[k][lang])}">{t[k]}</a>' for k in ("cars", "rank", "lease", "method"))
    body_src = body_src.replace('    <div class="tright">', f'    <nav class="hnav" aria-label="{t["navAria"]}">{hnav}</nav>\n    <div class="tright">', 1)
    fnav = "".join(f'<a href="{rel(path, P[k][lang])}">{t[k]}</a>' for k in ("cars", "rank", "lease", "method", "about", "privacy", "terms", "credits"))
    if CFG.get("telefon"):
        fnav += f'<a href="tel:{esc(CFG["telefon"])}">{esc(CFG["telefon_visning"])}</a>'
    body_src = body_src.replace('<footer class="foot gut">\n  <div class="shell">', f'<footer class="foot gut">\n  <div class="shell">\n    <nav class="fnav" aria-label="{t["footAria"]}">{fnav}</nav>', 1)
    nojs = {"sv": f'Kalkylatorn behöver JavaScript. Du kan ändå läsa om varje bil under <a href="{rel(path, P["cars"]["sv"])}">Alla bilar</a>.',
            "en": f'The calculator needs JavaScript. You can still read about every car under <a href="{rel(path, P["cars"]["en"])}">All cars</a>.'}[lang]
    body_src = body_src.replace('<main class="gut">', lease_teaser(data, lang) + '<main class="gut">', 1)
    if lang == "sv":
        body_src = body_src.replace("</main>\n", "</main>\n" + guide_sv(data), 1)
    doc = (f'<!doctype html>\n<html lang="{lang}">\n<head>\n{head}\n' + head_src + "\n</head>\n<body>\n"
           f'<noscript><p class="nojs">{nojs}</p></noscript>\n' + body_src + "\n</body>\n</html>\n")
    doc = doc.replace("__CSP__", csp(script_hashes(doc), chat_origin()), 1)
    out = APP / path / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding="utf-8")


def main():
    # databasen kontrolleras först: fel stoppar bygget (verktyg/kontrollera.py)
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "verktyg"))
    import kontrollera
    fel, varn = kontrollera.kontrollera()
    for t in varn:
        print("varning:", t)
    if fel:
        for t in fel:
            print("FEL:", t)
        raise SystemExit(f"{len(fel)} fel i databasen: bygget avbröts (se data/LÄSMIG.md)")
    print(f"databasen: {len(varn)} varningar, inga fel")
    data = sdata.load()
    for lang in ("sv", "en"):
        app_page(lang, (data or {}).get("i18n"), data)
    pairs = sidor.build_all(data)
    n = sum(1 for _ in APP.rglob("index.html"))
    print(f"byggde {n} sidor i {APP} ({len(pairs)} sidpar i sitemap.xml)" + ("" if data else ", utan modellsidor"))
    # syntaxkontroll av appens skript om Node.js finns
    if shutil.which("node"):
        js = "\n".join(re.findall(r"<script>(.*?)</script>", src, re.S))
        tmp = APP.parent / ".check.js"
        tmp.write_text(js, encoding="utf-8")
        r = subprocess.run(["node", "--check", str(tmp)], capture_output=True, text=True)
        tmp.unlink()
        print("script syntax:", "OK" if r.returncode == 0 else r.stderr[:400])


if __name__ == "__main__":
    main()
