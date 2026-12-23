"""Makes the hero photo files in public/photo from references/photo-hero.png.

wide:  the whole photo, for tablets and desktops
phone: only the hand and phone, for small mobile screens

The crop numbers are also used in src/app/globals.css (.photo and .screen), so the
sample screen stays exactly on the phone. Change both together.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "photo"
OUT.mkdir(parents=True, exist_ok=True)

photo = Image.open(ROOT / "references" / "photo-hero.png").convert("RGB")
crop = (950, 132, 1490, 762)

jobs = [("wide", photo, (768, 1152, 1536)), ("phone", photo.crop(crop), (400, 540))]
for name, image, widths in jobs:
    for w in widths:
        h = round(image.height * w / image.width)
        small = image if w == image.width else image.resize((w, h), Image.LANCZOS)
        small.save(OUT / f"{name}-{w}.avif", quality=64, speed=2)
        small.save(OUT / f"{name}-{w}.webp", quality=78, method=6)

for f in sorted(OUT.iterdir()):
    print(f.name, f"{f.stat().st_size / 1024:.0f} KB")
