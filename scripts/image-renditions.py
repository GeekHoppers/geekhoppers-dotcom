"""Brand recolor + responsive renditions for raster images under public/assets.

Usage (from repo root, needs Pillow + numpy):
    python scripts/image-renditions.py            # renditions + manifest only
    python scripts/image-renditions.py --recolor  # also shift indigo accents in blog photos to brand olive

Outputs, next to each source image:
    <name>-<width>.webp   for each width in WIDTHS (or LOGO_WIDTHS) that fits the source
and a manifest at src/data/image-renditions.json consumed by src/lib/images.ts, mapping
"/assets/.../file.jpg" -> {width, height, srcset: [[w, url], ...]}.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
MANIFEST = ROOT / "src" / "data" / "image-renditions.json"
WIDTHS = (480, 800, 1280)
LOGO_WIDTHS = (160, 320, 480)
PHOTO_QUALITY = 74
LOGO_QUALITY = 90

BRAND_DIR = PUBLIC / "assets" / "brand"
SOURCES = [
    *sorted((PUBLIC / "assets" / "blog").rglob("*.jpg")),
    *sorted((PUBLIC / "assets" / "images" / "scenes").glob("*.jpg")),
    BRAND_DIR / "gh-mark.png",
    BRAND_DIR / "gh-logo-stacked.png",
    BRAND_DIR / "gh-logo-stacked-white.png",
]

OLIVE_HUE = 89 / 360 * 255  # brand olive #506C31


def recolor(img: Image.Image) -> Image.Image:
    """Shift blue/indigo/violet hues (the old theme accent) toward brand olive."""
    hsv = np.asarray(img.convert("HSV")).astype(np.float32)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    deg = h / 255 * 360
    # full effect for 205-285 deg, fading out over 20 deg on each side
    w = np.clip(np.minimum((deg - 185) / 20, (305 - deg) / 20), 0, 1)
    # saturated accents shift to olive; bluish greys are neutralised instead of tinted green
    sat = np.clip(s / 90, 0, 1)
    h = h + w * np.clip(sat, 0.15, 1) * (OLIVE_HUE - h)
    s = s * (1 - w * (0.22 * sat + 0.7 * (1 - sat)))
    v = v * (1 - 0.28 * w * sat * (v / 255))
    out = np.stack([h, s, v], axis=-1).clip(0, 255).astype(np.uint8)
    return Image.fromarray(out, "HSV").convert("RGB")


def public_url(path: Path) -> str:
    return "/" + path.relative_to(PUBLIC).as_posix()


def main() -> None:
    do_recolor = "--recolor" in sys.argv
    manifest: dict[str, dict] = {}
    for src in SOURCES:
        if not src.exists():
            continue
        img = Image.open(src)
        is_logo = src.suffix.lower() == ".png"
        if not is_logo:
            img = img.convert("RGB")
            if do_recolor and "blog" in src.parts:
                img = recolor(img)
                img.save(src, quality=82, optimize=True, progressive=True)
        width, height = img.size
        quality = LOGO_QUALITY if is_logo else PHOTO_QUALITY
        targets = [w for w in (LOGO_WIDTHS if is_logo else WIDTHS) if w < width] + [width]
        srcset = []
        for w in targets:
            out = src.with_name(f"{src.stem}-{w}.webp")
            frame = img if w == width else img.resize((w, round(height * w / width)), Image.LANCZOS)
            frame.save(out, "WEBP", quality=quality, method=6)
            srcset.append([w, public_url(out)])
        manifest[public_url(src)] = {"width": width, "height": height, "srcset": srcset}
        print(f"{public_url(src)} -> {[w for w, _ in srcset]}")

    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"manifest: {MANIFEST.relative_to(ROOT)} ({len(manifest)} images)")


if __name__ == "__main__":
    main()
