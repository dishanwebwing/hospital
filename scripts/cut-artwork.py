"""Cuts the four supplied artwork sheets into 16 transparent, web-sized images.
Run from the project folder:  python scripts/cut-artwork.py

Every object is placed on an equal square at the same visual size, so any two
look equally big in the same box. Shapes are never changed. Only the
icons-management sheet is cleaned: floor shadows and haze are removed and its
grey whites are made slightly cooler and brighter to match the other sheets."""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

SHEETS = {
    "icons-booking": ["calendar", "token", "stethoscope", "prescription"],
    "icons-hospital": ["hospital", "chat", "lock", "reports"],
    "icons-services": ["wallet", "ambulance", "lab", "pharmacy"],
    "icons-management": ["bed", "staff", "theatre", "stock"],
}
WIDTHS = [180, 300, 440]


def clean(sheet):
    a = np.array(Image.open(f"references/{sheet}.webp").convert("RGBA"))
    solid = a[..., 3] > (245 if sheet == "icons-management" else 128)
    labels, n = nd.label(solid)
    sizes = nd.sum(solid, labels, range(1, n + 1))
    keep = np.isin(labels, 1 + np.flatnonzero(sizes > 2000))
    if sheet == "icons-management":
        return remove_shadow(a, keep)
    a[~nd.binary_dilation(keep, iterations=4)] = 0
    a[a[..., 3] < 6] = 0
    return a


def remove_shadow(a, keep):
    """Everything see-through on this sheet is shadow or haze. The soft edge is
    rebuilt from the solid object, using the object's own colours."""
    # Part of the object's edge is see-through too. It is lighter than any shadow.
    edge = nd.binary_dilation(keep, iterations=3) & (a[..., 3] > 120) & (a[..., :3].max(-1) > 125)
    shape = nd.gaussian_filter((keep | edge).astype(float), 1.8) > 0.5  # smooths the rough outline
    inner = nd.binary_erosion(shape, iterations=2) & keep
    nearest = nd.distance_transform_edt(~inner, return_distances=False, return_indices=True)
    rgb = a[..., :3][tuple(nearest)].astype(float)
    alpha = np.clip((nd.gaussian_filter(shape.astype(float), 0.9) - 0.1) / 0.8, 0, 1)

    # Cooler, brighter whites: only greys. Yellow, sky, navy and the warm lamp glow stay.
    high, low = rgb.max(-1), rgb.min(-1)
    fade = lambda x, a, b: 1 - np.clip((x - a) / (b - a), 0, 1)
    grey = fade(high - low, 16, 40) * fade(rgb[..., 0] - rgb[..., 2], 8, 20) * (1 - fade(high, 90, 150))
    cool = np.minimum(rgb * [1.015, 1.055, 1.11], 253)
    rgb += (cool - rgb) * nd.gaussian_filter(grey, 0.6)[..., None]
    return np.dstack([rgb, alpha * 255]).round().clip(0, 255).astype(np.uint8)


def trim(a):
    ys, xs = np.nonzero(a[..., 3] > 8)
    return a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def visual_size(a):
    """Between the size of the outline box and the area the object really fills."""
    h, w = a.shape[:2]
    return ((a[..., 3] / 255).sum() * w * h) ** 0.25


objects = {}
for sheet, names in SHEETS.items():
    a = clean(sheet)
    H, W = a.shape[:2]
    # assign every object to its quadrant by the object's own centre, so nothing is sliced
    labels, n = nd.label(a[..., 3] > 0)
    quad = np.zeros(n + 1, int)
    for k, (cy, cx) in enumerate(nd.center_of_mass(a[..., 3] > 0, labels, range(1, n + 1)), 1):
        quad[k] = 1 + (cy > H / 2) * 2 + (cx > W / 2)
    for q, name in enumerate(names, 1):
        b = a.copy()
        b[quad[labels] != q] = 0
        objects[name] = trim(b)

# The object that needs the most room at equal visual size decides the scale for all.
room = max(max(a.shape[:2]) / visual_size(a) for a in objects.values())
out = Path("public/art")
for old in out.glob("*.webp"):
    old.unlink()
for name, a in objects.items():
    im = Image.fromarray(a).convert("RGBa")  # premultiplied, so edges stay free of halos
    for width in WIDTHS:
        k = (width - 2) / room / visual_size(a)
        w, h = round(im.width * k), round(im.height * k)
        square = Image.new("RGBa", (width, width))
        square.paste(im.resize((w, h), Image.LANCZOS), ((width - w) // 2, (width - h) // 2))
        square.convert("RGBA").save(out / f"{name}-{width}.webp", quality=84, alpha_quality=92, method=6)
    print(f"{name:13}{a.shape[1]}x{a.shape[0]}  scale at {WIDTHS[-1]}px: {k:.2f}")

json.dump({"names": list(objects), "widths": WIDTHS}, open("src/config/art.json", "w"), indent=1)
print(sum(f.stat().st_size for f in out.glob("*-300.webp")) // 16384, "KB on average at 300px")
