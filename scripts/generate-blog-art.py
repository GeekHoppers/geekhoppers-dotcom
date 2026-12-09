"""Topic-specific technology illustrations for blog covers and inline article images.

Each article image is a small scene of real technology — servers, CDNs, clouds, databases,
browsers, cookies, networks — drawn from scripts/tech_illustrations.py and connected with
data-flow lines, so the picture explains the article's subject at a glance.

SVG scenes are rasterised with headless Microsoft Edge (or Chromium via BROWSER env var) to
the JPG paths the markdown already references; then run scripts/image-renditions.py.

Usage (repo root):  python scripts/generate-blog-art.py [slug ...]
"""

from __future__ import annotations

import math
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
import tech_illustrations as ti  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
BLOG_ASSETS = ROOT / "public" / "assets" / "blog"
CONTENT = ROOT / "src" / "content" / "blog"
FONTS = (ROOT / "public" / "fonts").as_uri()
W, H = 1280, 720


# --- rendering -------------------------------------------------------------------------

def render_node(node):
    out = [f'<g transform="translate({node["x"]:.0f} {node["y"]:.0f})">',
           f'<ellipse cx="0" cy="{98 * node["scale"]:.0f}" rx="{86 * node["scale"]:.0f}" ry="{12 * node["scale"]:.0f}" fill="#22301A" opacity="0.08"/>',
           f'<g transform="scale({node["scale"]})">', *ti.ICONS[node["icon"]](**node["kw"]), "</g>"]
    for b in node["badges"]:
        kind, dx, dy, *label = b
        out += ti.badge(kind, dx * node["scale"], dy * node["scale"], *(label or [""]))
    if node["label"]:
        y = 128 * node["scale"] + 8
        w = len(node["label"]) * 10.6 + 40
        out.append(f'<rect x="{-w / 2:.0f}" y="{y - 22:.0f}" width="{w:.0f}" height="40" rx="20" fill="#FFFFFF" stroke="#C6DBB5" stroke-width="2"/>')
        out.append(ti.text(0, y + 3, node["label"], 18, ti.DEEP, 600))
    out.append("</g>")
    return out


def render_link(a, b, opts):
    ax, ay, bx, by = a["x"], a["y"], b["x"], b["y"]
    dist = math.hypot(bx - ax, by - ay)
    ux, uy = (bx - ax) / dist, (by - ay) / dist
    ra, rb = 112 * a["scale"], 120 * b["scale"]
    sx, sy, ex, ey = ax + ux * ra, ay + uy * ra, bx - ux * rb, by - uy * rb
    # gentle arc
    mx, my = (sx + ex) / 2 - uy * 26, (sy + ey) / 2 + ux * 26 - (14 if abs(uy) < 0.3 else 0)
    color = ti.CORAL if opts.get("bad") else ti.SAGE
    out = [f'<path d="M{sx:.0f} {sy:.0f} Q{mx:.0f} {my:.0f} {ex:.0f} {ey:.0f}" fill="none" stroke="{color}" stroke-width="4" '
           f'stroke-dasharray="2 12" stroke-linecap="round"/>']
    # arrow head
    tx, ty = ex - mx, ey - my
    tl = math.hypot(tx, ty)
    tx, ty = tx / tl, ty / tl
    out.append(f'<path d="M{ex - tx * 16 - ty * 9:.0f} {ey - ty * 16 + tx * 9:.0f} L{ex:.0f} {ey:.0f} L{ex - tx * 16 + ty * 9:.0f} {ey - ty * 16 - tx * 9:.0f}" '
               f'fill="none" stroke="{color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')
    # data packets travelling along the link
    for t, c in ((0.38, ti.OLIVE), (0.62, ti.AMBER)):
        px = (1 - t) ** 2 * sx + 2 * (1 - t) * t * mx + t ** 2 * ex
        py = (1 - t) ** 2 * sy + 2 * (1 - t) * t * my + t ** 2 * ey
        out.append(f'<rect x="{px - 9:.0f}" y="{py - 7:.0f}" width="18" height="14" rx="4" fill="{c if not opts.get("bad") else ti.CORAL}"/>')
    if opts.get("label"):
        t = 0.5
        px = 0.25 * sx + 0.5 * mx + 0.25 * ex
        py = 0.25 * sy + 0.5 * my + 0.25 * ey - 30
        out += ti.badge("pill-bad" if opts.get("bad") else "pill", px, py, opts["label"])
    return out


def render_svg(spec) -> str:
    body = [f'<rect width="{W}" height="{H}" fill="{ti.WASH}"/>',
            f'<circle cx="{W - 80}" cy="20" r="320" fill="{ti.MIST}"/>',
            f'<circle cx="60" cy="{H + 20}" r="240" fill="#EEF4E8"/>']
    for gx in range(20, W, 40):
        for gy in range(20, H, 40):
            body.append(f'<circle cx="{gx}" cy="{gy}" r="1.6" fill="{ti.OLIVE}" opacity="0.12"/>')
    chip = spec["chip"].upper()
    cw = len(chip) * 9.6 + 50
    body.append(f'<rect x="48" y="36" width="{cw:.0f}" height="36" rx="18" fill="#FFFFFF" stroke="{ti.LIGHT}" stroke-width="2"/>')
    body.append(f'<circle cx="70" cy="54" r="6" fill="{ti.SAGE}"/>')
    body.append(ti.text(84, 59, chip, 13, ti.OLIVE, 700, "start").replace("<text", '<text letter-spacing="1.3"'))
    nodes = spec["nodes"]
    for link in spec["links"]:
        i, j, *rest = link
        body += render_link(nodes[i], nodes[j], rest[0] if rest else {})
    for node in nodes:
        body += render_node(node)
    fonts = "".join(
        f"@font-face{{font-family:Poppins;font-weight:{wt};src:url('{FONTS}/poppins-latin-{wt}-normal.woff2')}}"
        for wt in (500, 600, 700)
    )
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
            f"<style>{fonts}</style>{''.join(body)}</svg>")


def browser_exe() -> str:
    if os.environ.get("BROWSER"):
        return os.environ["BROWSER"]
    for p in (r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
              r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
              "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"):
        if Path(p).exists():
            return p
    raise SystemExit("Set BROWSER to a Chromium executable")


def rasterise(svg: str, out: Path, tmp: Path) -> None:
    svg_file = tmp / f"{out.parent.name}-{out.stem}.svg"
    png_file = svg_file.with_suffix(".png")
    svg_file.write_text(svg, encoding="utf-8")
    subprocess.run([browser_exe(), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    "--allow-file-access-from-files", f"--window-size={W},{H}", f"--screenshot={png_file}", svg_file.as_uri()],
                   check=True, capture_output=True, timeout=60)
    Image.open(png_file).convert("RGB").crop((0, 0, W, H)).save(out, quality=86, optimize=True, progressive=True)


def update_alt(slug: str, filename: str, alt: str) -> None:
    md = CONTENT / f"{slug}.md"
    text = md.read_text(encoding="utf-8")
    path = f"/assets/blog/{slug}/{filename}"
    text = re.sub(rf"!\[[^\]]*\]\({re.escape(path)}\)", lambda _: f"![{alt}]({path})", text)
    if filename == "cover.jpg":
        text = re.sub(r"(?m)^coverAlt:.*$", lambda _: f'coverAlt: "{alt}"', text)
    md.write_text(text, encoding="utf-8")


def main() -> None:
    from blog_scenes import PAGE_SCENES, SCENES

    only = set(sys.argv[1:])
    scenes_dir = ROOT / "public" / "assets" / "images" / "scenes"
    scenes_dir.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for (slug, filename), spec in SCENES.items():
            if only and slug not in only:
                continue
            rasterise(render_svg(spec), BLOG_ASSETS / slug / filename, Path(tmp))
            update_alt(slug, filename, spec["alt"])
            print(f"rendered {slug}/{filename}")
        for name, spec in PAGE_SCENES.items():
            if only and name not in only:
                continue
            rasterise(render_svg(spec), scenes_dir / f"{name}.jpg", Path(tmp))
            print(f"rendered scenes/{name}.jpg")
    # alt text for page scenes lives next to the images for pages to import
    import json
    (ROOT / "src" / "data" / "scene-alts.json").write_text(
        json.dumps({f"/assets/images/scenes/{k}.jpg": v["alt"] for k, v in PAGE_SCENES.items()}, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
