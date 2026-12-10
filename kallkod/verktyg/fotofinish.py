"""Gör enhetliga bilfoton av frilagda PNG:er (från frilagg.swift).

Alla bilar hamnar i samma ram, på samma marklinje och i samma skala (efter bilens verkliga längd),
med en egen mjuk skugga i stället för fotots skuggor. Skriver till ../app/img/foto/:
  <id>.jpg (1200x750) + <id>-m.png (mask) och <id>-s.jpg (640x400) + <id>-ms.png.

    python3 verktyg/fotofinish.py <frilagd.png> <id> [original.jpg] [--flip]

Med originalfotot som tredje argument skärps utklippets kant efter fotots verkliga kanter.
"""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance

D = pathlib.Path(__file__).resolve().parent.parent
import os
DST = pathlib.Path(os.environ.get("FOTO_DST", D / "app" / "img" / "foto"))
DIMS = json.load(open(D / "bildgenerator" / "dims.json"))
OW, OH = 1200, 750
GROUND = 0.86          # marklinjen (hjulens underkant) i andel av höjden
BG = (236, 238, 233)   # färg under masken (syns aldrig, men ger rena JPEG-kanter)


def box(a, r):
    """Medelvärde i en kvadrat med radien r (snabbt, med kumulativa summor)."""
    if r < 1: return a
    p = np.pad(a, r, mode="edge")
    c = np.cumsum(np.cumsum(p, 0), 1)
    c = np.pad(c, ((1, 0), (1, 0)))
    k = 2 * r + 1
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)


def refine(im, orig):
    """Skärper utklippets kant: masken följer fotots verkliga kanter (guided filter), dras in en aning
    så att bakgrundsrester försvinner, och kantens färg hämtas inifrån bilen i stället för från bakgrunden."""
    a0 = np.asarray(im)[:, :, 3].astype(float) / 255
    if orig is not None and orig.size == im.size:
        rgb = np.asarray(orig.convert("RGB")).astype(float)
    else:
        rgb = np.asarray(im.convert("RGB")).astype(float)
        orig = None
    r = max(3, round(im.size[0] / 240))
    a = a0
    if orig is not None:
        num = np.zeros_like(a0); den = np.zeros_like(a0)
        # Guided filter per färgkanal; den kanal som skiljer bil från bakgrund bäst väger tyngst.
        for ch in range(3):
            I = rgb[:, :, ch] / 255
            mI, mp = box(I, r), box(a0, r)
            cov = box(I * a0, r) - mI * mp
            var = box(I * I, r) - mI * mI
            A = cov / (var + 2e-4)
            B = mp - A * mI
            q = box(A, r) * I + box(B, r)
            w = var + 1e-5
            num += q * w; den += w
        q = np.clip(num / den, 0, 1)
        band = box(a0, r)
        edge = (band > 0.02) & (band < 0.98)
        a = np.where(edge, np.clip((q - 0.5) * 2.2 + 0.5, 0, 1), a0)
    # Dra in kanten ungefär en pixel och gör den mjuk i stället för hackig.
    a = np.clip((box(a, 1) - 0.5) * 1.6 + 0.42, 0, 1)
    # Kantfärg inifrån bilen: sprid färgen från säkra bilpixlar ut över kantzonen.
    inner = (box(a, 2) > 0.985).astype(float)
    k = max(3, r // 2)
    wsum = box(inner, k)
    out = rgb.copy()
    edge = (a > 0) & (inner < 1) & (wsum > 0.02)
    for ch in range(3):
        fill = box(rgb[:, :, ch] * inner, k) / np.maximum(wsum, 1e-6)
        t = np.clip(a, 0, 1) ** 2          # nästan täckande pixlar behåller mest av sin egen färg
        out[:, :, ch] = np.where(edge, rgb[:, :, ch] * t + fill * (1 - t), rgb[:, :, ch])
    return Image.fromarray(np.dstack([out, a * 255]).clip(0, 255).astype(np.uint8), "RGBA")


def lower_hull(yb):
    """Undre höljet runt bilens underkant: linjen där bilen möter marken, från hjul till hjul."""
    xs = np.where(yb >= 0)[0]
    hull = []
    for x in xs:
        p = (float(x), float(yb[x]))
        while len(hull) >= 2:
            (x1, y1), (x2, y2) = hull[-2], hull[-1]
            if (x2 - x1) * (p[1] - y1) - (y2 - y1) * (p[0] - x1) >= 0:   # mittpunkten ligger ovanför linjen
                hull.pop()
            else:
                break
        hull.append(p)
    hx = np.array([h[0] for h in hull]); hy = np.array([h[1] for h in hull])
    return xs, np.interp(xs, hx, hy)


def finish(src, mid, flip=False, length_mm=None, orig=None):
    im = Image.open(src).convert("RGBA")
    og = Image.open(orig) if orig and pathlib.Path(orig).exists() else None
    im = refine(im, og)
    if flip:
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    a = np.asarray(im)[:, :, 3]
    ys, xs = np.where(a > 128)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    car = im.crop((x0, y0, x1 + 1, y1 + 1))
    bw, bh = car.size
    L = (length_mm or DIMS.get(mid, [4500])[0]) / 1000
    # Längre bilar fyller mer av bredden, men aldrig högre än ramen tillåter.
    f = 0.70 + 0.16 * min(1, max(0, (L - 3.5) / 1.6))
    s = min(f * OW / bw, (GROUND - 0.10) * OH / bh)
    nw, nh = max(1, round(bw * s)), max(1, round(bh * s))
    car = car.resize((nw, nh), Image.LANCZOS)
    # Jämna ut exponeringen lite: ljusare mörka foton, svagt mer kontrast.
    rgb = np.asarray(car.convert("RGB")).astype(float)
    al = np.asarray(car)[:, :, 3] > 128
    px = rgb[al]
    lum = float((0.299 * px[:, 0] + 0.587 * px[:, 1] + 0.114 * px[:, 2]).mean()) if al.any() else 120.0
    gain = min(1.18, max(0.92, 118 / max(lum, 1)) ** 0.5)
    car_rgb = ImageEnhance.Brightness(car.convert("RGB")).enhance(gain)
    car_rgb = ImageEnhance.Contrast(car_rgb).enhance(1.04)
    car = Image.merge("RGBA", (*car_rgb.split(), car.split()[3]))

    cx = OW // 2
    left, bottom = cx - nw // 2, round(GROUND * OH)
    top = bottom - nh
    full = Image.new("L", (OW, OH), 0)
    full.paste(car.split()[3], (left, top))
    fa = np.asarray(full)

    # Skugga som följer bilens underkant. I sned vy står hjulen på olika höjd i bilden, så en rak
    # ellips lämnar bakhjulen i luften. Här byggs skuggan från linjen mellan hjulens underkanter.
    solid = fa > 128
    H = np.arange(OH)[:, None]
    yb = np.where(solid.any(0), (solid * H).max(0), -1)
    hx, hy = lower_hull(yb)
    yy = np.arange(OH)[:, None].astype(float)
    hull = np.full(OW, -1e9); under = np.full(OW, 1e9)
    hull[hx] = hy; under[hx] = yb[hx]
    cols = hull > 0
    # 1. Mörkt under bilen: mellan karossens underkant och marklinjen.
    core = ((yy > under - 3) & (yy <= hull + 1) & cols).astype(float)
    # 2. Kontaktskugga: ett smalt band längs marklinjen, tätast precis under däcken.
    contact = ((yy > hull - nh * 0.02) & (yy <= hull + nh * 0.022) & cols).astype(float)
    # 3. Mjuk skugga som breder ut sig på marken framför bilen.
    soft = ((yy > hull - nh * 0.05) & (yy <= hull + nh * 0.07) & cols).astype(float)
    g = lambda m, r: np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
    sa = np.maximum.reduce([g(core, 4) * 0.72, g(contact, 4) * 0.78, g(soft, 16) * 0.50])
    sa = np.clip(sa + g(soft, 34) * 0.22, 0, 0.86)
    sh = Image.fromarray((sa * 255).astype(np.uint8))

    color = Image.new("RGB", (OW, OH), BG)
    shadow_rgb = Image.new("RGB", (OW, OH), (26, 28, 27))
    color.paste(shadow_rgb, (0, 0), sh)
    color.paste(car.convert("RGB"), (left, top), car.split()[3])
    mask = Image.fromarray(np.maximum(np.asarray(sh), fa))

    DST.mkdir(parents=True, exist_ok=True)
    color.save(DST / f"{mid}.jpg", quality=84, optimize=True, progressive=True)
    Image.merge("LA", (Image.new("L", (OW, OH), 0), mask)).save(DST / f"{mid}-m.png", optimize=True)
    sc = color.resize((640, 400), Image.LANCZOS)
    sm = mask.resize((640, 400), Image.LANCZOS)
    sc.save(DST / f"{mid}-s.jpg", quality=82, optimize=True, progressive=True)
    Image.merge("LA", (Image.new("L", (640, 400), 0), sm)).save(DST / f"{mid}-ms.png", optimize=True)


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    finish(a[0], a[1], flip="--flip" in sys.argv, orig=a[2] if len(a) > 2 else None)
    print("ok", a[1])
