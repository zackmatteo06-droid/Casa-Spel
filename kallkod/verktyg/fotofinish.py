"""Gör enhetliga bilfoton av frilagda PNG:er (från frilagg.swift).

Alla bilar hamnar i samma ram, på samma marklinje och i samma skala (efter bilens verkliga längd),
med en egen mjuk skugga i stället för fotots skuggor. Skriver till ../app/img/foto/:
  <id>.jpg (1200x750) + <id>-m.png (mask) och <id>-s.jpg (640x400) + <id>-ms.png.

    python3 verktyg/fotofinish.py <frilagd.png> <id> [--flip]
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


def finish(src, mid, flip=False, length_mm=None):
    im = Image.open(src).convert("RGBA")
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

    # Skugga: mjuk ellips under bilen + tätare kontaktskugga vid hjulen.
    sh = Image.new("L", (OW, OH), 0)
    sa = np.zeros((OH, OW), float)
    yy, xx = np.mgrid[0:OH, 0:OW]
    # Bred mjuk skugga som börjar en bit upp under bilen, så att den når båda hjulparen i sned vy.
    rx, ry = nw * 0.53, max(12, nh * 0.115)
    e = ((xx - cx) / rx) ** 2 + ((yy - (bottom - nh * 0.055)) / ry) ** 2
    sa += np.clip(1 - e, 0, 1) ** 1.1 * 0.50
    rx2, ry2 = nw * 0.47, max(6, nh * 0.05)
    e2 = ((xx - cx) / rx2) ** 2 + ((yy - (bottom - nh * 0.03)) / ry2) ** 2
    sa += np.clip(1 - e2, 0, 1) * 0.35
    sh = Image.fromarray((np.clip(sa, 0, 0.75) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(11))

    color = Image.new("RGB", (OW, OH), BG)
    shadow_rgb = Image.new("RGB", (OW, OH), (40, 42, 40))
    color.paste(shadow_rgb, (0, 0), sh)
    color.paste(car.convert("RGB"), (left, top), car.split()[3])
    mask = sh.copy()
    full = Image.new("L", (OW, OH), 0)
    full.paste(car.split()[3], (left, top))
    mask = Image.fromarray(np.maximum(np.asarray(mask), np.asarray(full)))

    DST.mkdir(parents=True, exist_ok=True)
    color.save(DST / f"{mid}.jpg", quality=84, optimize=True, progressive=True)
    Image.merge("LA", (Image.new("L", (OW, OH), 0), mask)).save(DST / f"{mid}-m.png", optimize=True)
    sc = color.resize((640, 400), Image.LANCZOS)
    sm = mask.resize((640, 400), Image.LANCZOS)
    sc.save(DST / f"{mid}-s.jpg", quality=82, optimize=True, progressive=True)
    Image.merge("LA", (Image.new("L", (640, 400), 0), sm)).save(DST / f"{mid}-ms.png", optimize=True)


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    finish(a[0], a[1], flip="--flip" in sys.argv)
    print("ok", a[1])
