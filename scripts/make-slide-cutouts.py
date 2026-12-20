"""Make the hero slider's bag cutouts: public/images/slides/product-<id>.webp.

Each product's main image is a square poster (title band, logo, orange swoosh, "ORDER NOW").
This cuts the bag out, drops the poster graphics, and writes a transparent WebP 640px tall.
Check every result by eye: white bags on white grounds are the hard case.

Setup (once, in any folder outside the repo):
    python3 -m venv .venv && .venv/bin/pip install "rembg[cpu]" scipy pillow
Run from the repo root:
    .venv/bin/python scripts/make-slide-cutouts.py            # all products
    .venv/bin/python scripts/make-slide-cutouts.py 6          # one product id

Then update CUTOUT_SIZE in src/components/HeroProductSlider.tsx with the printed sizes.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from rembg import new_session, remove
from scipy import ndimage

# Product id -> main image in public/images (the `image` field in src/constants/products.ts).
SOURCES = {
    1: "01_شنط_مطبوعة_بشعارك_1x1.jpg",
    2: "softbagsCover.webp",
    3: "canvas.webp",
    4: "solfan1.webp",
    5: "ziplock-bag-2.webp",
}
# Products whose bag is itself orange or yellow: no orange clean-up at all.
ORANGE_BAGS = {2}
# Products whose poster swoosh touches the bag: remove every orange pixel before keeping the bag.
SWOOSH_TOUCHES_BAG = {4, 5}
HEIGHT = 640


def is_orange(rgb: np.ndarray) -> np.ndarray:
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    return (r - b > 60) & (r > 140) & (g > 50) & (g < 210)


def keep_largest(a: np.ndarray, share: float, grow: int, opening: int = 0) -> None:
    """Keep pieces at least `share` of the largest one; drop arrows, labels and specks."""
    mask = a[..., 3] > 40
    if opening:
        mask = ndimage.binary_opening(mask, iterations=opening)
    lab, n = ndimage.label(mask)
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    keep = np.isin(lab, [k + 1 for k, s in enumerate(sizes) if s >= sizes.max() * share])
    a[~ndimage.binary_dilation(keep, iterations=grow), 3] = 0


def cut(session, src: Path, pid: int) -> Image.Image:
    a = np.array(remove(Image.open(src).convert("RGB"), session=session).convert("RGBA"))
    a[: int(a.shape[0] * 0.2), :, 3] = 0  # title band and logo
    if pid in SWOOSH_TOUCHES_BAG:
        a[ndimage.binary_dilation(is_orange(a[..., :3].astype(int)), iterations=4), 3] = 0
    keep_largest(a, share=0.08, grow=3, opening=2)

    if pid not in ORANGE_BAGS:
        # Orange fringe left on the bag's outline by the swoosh behind it. Printed orange
        # inside the bag (a logo) is untouched: only a 6px band along the edge is cleaned.
        inside = a[..., 3] > 40
        edge = inside & ~ndimage.binary_erosion(inside, iterations=6)
        fringe = ndimage.binary_dilation(edge & is_orange(a[..., :3].astype(int)), iterations=2) & edge
        a[fringe, 3] = 0
    keep_largest(a, share=0.01, grow=2)

    im = Image.fromarray(a)
    im = im.crop(im.getbbox())
    return im.resize((round(im.width * HEIGHT / im.height), HEIGHT), Image.LANCZOS)


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    ids = [int(x) for x in sys.argv[1:]] or list(SOURCES)
    session = new_session("birefnet-general-lite")
    out_dir = root / "public/images/slides"
    out_dir.mkdir(parents=True, exist_ok=True)
    for pid in ids:
        im = cut(session, root / "public/images" / SOURCES[pid], pid)
        im.save(out_dir / f"product-{pid}.webp", quality=82, method=6)
        print(f"{pid}: [{im.width}, {im.height}]")


if __name__ == "__main__":
    main()
