"""Cuts the supplied artwork sheets into transparent, web-sized images.
Run from the project folder:  python scripts/cut-artwork.py
Only near-invisible smudges outside the objects are removed. Object pixels stay as supplied."""
import json
import numpy as np
from PIL import Image
from scipy import ndimage as nd

SHEETS = {
    "icons-booking": ["calendar", "token", "stethoscope", "prescription"],
    "icons-hospital": ["hospital", "chat", "lock", "reports"],
    "icons-services": ["wallet", "ambulance", "lab", "pharmacy"],
}

def clean(path):
    a = np.array(Image.open(path).convert("RGBA"))
    solid = a[..., 3] > 128
    labels, n = nd.label(solid)
    sizes = nd.sum(solid, labels, range(1, n + 1))
    keep = np.isin(labels, 1 + np.flatnonzero(sizes > 2000))
    near = nd.binary_dilation(keep, iterations=4)
    a[~near] = 0
    a[a[..., 3] < 6] = 0
    return a

def save(a, name, widths):
    ys, xs = np.nonzero(a[..., 3])
    a = a[max(ys.min() - 2, 0):ys.max() + 3, max(xs.min() - 2, 0):xs.max() + 3]
    im = Image.fromarray(a)
    full = im.width
    out = sorted({min(w, full) for w in widths})
    for w in out:
        # premultiplied resize keeps edges free of halos
        r = im.convert("RGBa").resize((w, round(im.height * w / full)), Image.LANCZOS).convert("RGBA") if w < full else im
        r.save(f"public/art/{name}-{w}.webp", quality=86, alpha_quality=95, method=6)
    return {"w": im.width, "h": im.height, "widths": out}

meta = {"hero": save(clean("references/hero.webp"), "hero", [480, 800, 2000])}
for sheet, names in SHEETS.items():
    a = clean(f"references/{sheet}.webp")
    H, W = a.shape[:2]
    # assign every object to its quadrant by the object's own centre, so nothing is sliced
    labels, n = nd.label(a[..., 3] > 0)
    quad = np.zeros(n + 1, int)
    for k, (cy, cx) in enumerate(nd.center_of_mass(a[..., 3] > 0, labels, range(1, n + 1)), 1):
        quad[k] = 1 + (cy > H / 2) * 2 + (cx > W / 2)
    for q, name in enumerate(names, 1):
        b = a.copy()
        b[quad[labels] != q] = 0
        meta[name] = save(b, name, [280, 2000])
json.dump(meta, open("src/config/art.json", "w"), indent=1)
print(meta)
