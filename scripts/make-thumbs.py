"""Writes the product gallery thumbnails: public/images/thumbs/<name>.webp, 160x160
(the 80px thumbnail at 2x), one per gallery photo listed in src/constants/products.ts.
Run it after adding or replacing a product photo:  python3 scripts/make-thumbs.py
Needs Pillow with WebP support (pip install pillow). See thumbPath() in src/utils/productUtils.ts.
"""
import os
import re
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
OUT = os.path.join(PUBLIC, "images", "thumbs")
SIZE = 160

catalog = open(os.path.join(ROOT, "src", "constants", "products.ts"), encoding="utf-8").read()
# Only the PRODUCTS array: image paths quoted outside comments.
products = catalog.split("export const PRODUCT_IMAGE_ALTS")[0]
paths = sorted({m for line in products.splitlines() if not line.strip().startswith("//")
                for m in re.findall(r'"(/images/[^"]+)"', line)})

os.makedirs(OUT, exist_ok=True)
for src in paths:
    name = os.path.splitext(os.path.basename(src))[0]
    with Image.open(os.path.join(PUBLIC, src.lstrip("/"))) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        # Same framing as the thumbnail's object-cover: centre crop to a square.
        thumb = ImageOps.fit(im, (SIZE, SIZE), Image.LANCZOS)
        dest = os.path.join(OUT, f"{name}.webp")
        thumb.save(dest, "WEBP", quality=80, method=6)
        print(f"{src} -> images/thumbs/{name}.webp ({os.path.getsize(dest) // 1024} KB)", file=sys.stdout)
