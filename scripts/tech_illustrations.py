"""Flat vector technology illustrations (servers, clouds, cookies, networks...) in the
Geek Hoppers palette. Each icon draws inside a ~180x180 box centred on (0, 0); scenes place
and scale them. Used by scripts/generate-blog-art.py.
"""

from __future__ import annotations

import math
from html import escape

OLIVE, DEEP, NIGHT, SAGE = "#506C31", "#3D5424", "#22301A", "#8DB073"
LIGHT, MIST, WASH, INK, MUTED = "#C6DBB5", "#E9F1E1", "#F5F9F1", "#1C2614", "#5F6E53"
AMBER, CORAL, WHITE, CHOC = "#E2B04A", "#E07A5F", "#FFFFFF", "#6B4423"
FONT = "Poppins, 'Segoe UI', sans-serif"

_uid = 0


def uid(prefix: str) -> str:
    global _uid
    _uid += 1
    return f"{prefix}{_uid}"


def text(x, y, s, size=16, fill=INK, weight=600, anchor="middle"):
    return (f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}">{escape(s)}</text>')


def vgrad(c1, c2):
    gid = uid("g")
    return gid, (f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1">'
                 f'<stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>')


# --- screens shown inside laptops / browsers / phones ----------------------------------

def screen(kind, x, y, w, h):
    s = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{WHITE}"/>']
    pad = w * 0.08
    if kind == "page":
        s.append(f'<rect x="{x + pad}" y="{y + h * 0.12}" width="{w * 0.55}" height="{h * 0.1}" rx="3" fill="{INK}" opacity="0.85"/>')
        s.append(f'<rect x="{x + pad}" y="{y + h * 0.3}" width="{w * 0.7}" height="{h * 0.06}" rx="3" fill="{LIGHT}"/>')
        s.append(f'<rect x="{x + pad}" y="{y + h * 0.42}" width="{w * 0.5}" height="{h * 0.06}" rx="3" fill="{LIGHT}"/>')
        s.append(f'<rect x="{x + pad}" y="{y + h * 0.6}" width="{w * 0.3}" height="{h * 0.14}" rx="{h * 0.07}" fill="{OLIVE}"/>')
        s.append(f'<rect x="{x + w * 0.62}" y="{y + h * 0.55}" width="{w * 0.3}" height="{h * 0.33}" rx="4" fill="{MIST}"/>')
    elif kind in ("form", "focus"):
        for i in range(2):
            fy = y + h * (0.14 + i * 0.3)
            stroke = OLIVE if (kind == "focus" and i == 1) else LIGHT
            sw = 3 if (kind == "focus" and i == 1) else 1.5
            s.append(f'<rect x="{x + pad}" y="{fy}" width="{w - 2 * pad}" height="{h * 0.18}" rx="4" fill="{WHITE}" stroke="{stroke}" stroke-width="{sw}"/>')
        s.append(f'<rect x="{x + pad}" y="{y + h * 0.74}" width="{w * 0.4}" height="{h * 0.15}" rx="{h * 0.075}" fill="{OLIVE}"/>')
    elif kind == "error":
        cx, cy = x + w / 2, y + h * 0.4
        s.append(f'<circle cx="{cx}" cy="{cy}" r="{h * 0.2}" fill="{MIST}"/>')
        s.append(text(cx, cy + h * 0.08, "!", h * 0.26, OLIVE, 700))
        s.append(f'<rect x="{cx - w * 0.25}" y="{y + h * 0.68}" width="{w * 0.5}" height="{h * 0.06}" rx="3" fill="{LIGHT}"/>')
        s.append(f'<rect x="{cx - w * 0.15}" y="{y + h * 0.8}" width="{w * 0.3}" height="{h * 0.12}" rx="{h * 0.06}" fill="{OLIVE}"/>')
    elif kind == "banner":
        s += screen("page", x, y, w, h)[1:]
        s.append(f'<rect x="{x + pad / 2}" y="{y + h * 0.55}" width="{w - pad}" height="{h * 0.4}" rx="6" fill="{WHITE}" stroke="{SAGE}" stroke-width="2"/>')
        s.append(f'<circle cx="{x + pad * 1.6}" cy="{y + h * 0.7}" r="{h * 0.07}" fill="#D9A86C"/>')
        s.append(f'<rect x="{x + pad * 2.6}" y="{y + h * 0.67}" width="{w * 0.5}" height="{h * 0.05}" rx="2" fill="{LIGHT}"/>')
        s.append(f'<rect x="{x + pad * 1.2}" y="{y + h * 0.8}" width="{w * 0.3}" height="{h * 0.1}" rx="{h * 0.05}" fill="{OLIVE}"/>')
        s.append(f'<rect x="{x + pad * 1.2 + w * 0.34}" y="{y + h * 0.8}" width="{w * 0.3}" height="{h * 0.1}" rx="{h * 0.05}" fill="{WHITE}" stroke="{OLIVE}" stroke-width="1.5"/>')
    elif kind == "chart":
        for i, v in enumerate((0.35, 0.55, 0.45, 0.75, 0.62)):
            bw = (w - 2 * pad) / 5
            s.append(f'<rect x="{x + pad + i * bw + bw * 0.15}" y="{y + h * (0.88 - v * 0.75)}" width="{bw * 0.7}" height="{h * v * 0.75}" rx="2" fill="{OLIVE if i == 3 else SAGE}"/>')
    elif kind == "preview":
        s += screen("page", x, y, w, h)[1:]
        s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h * 0.1}" fill="{AMBER}"/>')
    elif kind == "lang":
        s += screen("page", x, y, w, h)[1:]
        for i, code in enumerate(("EN", "DE", "FR")):
            s.append(f'<rect x="{x + w * 0.55 + i * w * 0.14}" y="{y + h * 0.1}" width="{w * 0.12}" height="{h * 0.12}" rx="3" fill="{OLIVE if i == 1 else MIST}"/>')
            s.append(text(x + w * 0.61 + i * w * 0.14, y + h * 0.19, code, h * 0.08, WHITE if i == 1 else OLIVE, 700))
    return s


# --- devices ---------------------------------------------------------------------------

def laptop(screen_kind="page"):
    s = [f'<rect x="-82" y="-70" width="164" height="112" rx="10" fill="{NIGHT}"/>']
    s += screen(screen_kind, -74, -62, 148, 96)
    s.append(f'<path d="M-100 42 H100 L90 60 H-90 Z" fill="{LIGHT}"/>')
    s.append(f'<path d="M-100 42 H100 V46 H-100 Z" fill="{SAGE}"/>')
    s.append(f'<rect x="-20" y="42" width="40" height="6" rx="3" fill="{SAGE}"/>')
    return s


def browser(screen_kind="page", url=""):
    s = [f'<rect x="-92" y="-70" width="184" height="140" rx="12" fill="{WHITE}" stroke="{LIGHT}" stroke-width="2"/>',
         f'<path d="M-92 -58 a12 12 0 0 1 12 -12 h160 a12 12 0 0 1 12 12 v14 h-184 z" fill="{MIST}"/>']
    for i, c in enumerate((CORAL, AMBER, SAGE)):
        s.append(f'<circle cx="{-78 + i * 12}" cy="-57" r="4" fill="{c}"/>')
    s.append(f'<rect x="-36" y="-63" width="118" height="13" rx="6.5" fill="{WHITE}"/>')
    if url:
        s.append(text(-30, -53, url, 9, MUTED, 600, "start"))
    s += screen(screen_kind, -86, -42, 172, 106)
    return s


def phone(screen_kind="page"):
    s = [f'<rect x="-44" y="-82" width="88" height="164" rx="16" fill="{NIGHT}"/>']
    s += screen(screen_kind, -37, -66, 74, 134)
    s.append(f'<rect x="-12" y="-76" width="24" height="5" rx="2.5" fill="{DEEP}"/>')
    return s


def server(leds=(SAGE, SAGE, AMBER, SAGE)):
    g, gd = vgrad(OLIVE, DEEP)
    s = [f'<defs>{gd}</defs>',
         f'<path d="M-50 -82 L-38 -94 H62 L50 -82 Z" fill="{SAGE}"/>',
         f'<path d="M50 -82 L62 -94 V70 L50 82 Z" fill="{NIGHT}"/>',
         f'<rect x="-50" y="-82" width="100" height="164" rx="6" fill="url(#{g})"/>']
    for i, led in enumerate(leds):
        y = -70 + i * 37
        s.append(f'<rect x="-40" y="{y}" width="80" height="28" rx="5" fill="{NIGHT}" opacity="0.55"/>')
        for k in range(4):
            s.append(f'<rect x="{-32 + k * 9}" y="{y + 8}" width="5" height="12" rx="2" fill="{DEEP}"/>')
        s.append(f'<circle cx="{22}" cy="{y + 14}" r="4" fill="{led}"/>')
        s.append(f'<circle cx="{32}" cy="{y + 14}" r="4" fill="{SAGE}" opacity="0.5"/>')
    return s


def database():
    g, gd = vgrad(SAGE, OLIVE)
    s = [f'<defs>{gd}</defs>']
    for i, y in enumerate((30, -8, -46)):
        s.append(f'<path d="M-62 {y} V{y + 32} a62 18 0 0 0 124 0 V{y} Z" fill="url(#{g})"/>')
        s.append(f'<ellipse cx="0" cy="{y}" rx="62" ry="18" fill="{LIGHT if i == 2 else SAGE}"/>')
        s.append(f'<circle cx="40" cy="{y + 30}" r="4" fill="{AMBER}"/>')
    s.append(f'<ellipse cx="0" cy="-46" rx="62" ry="18" fill="{LIGHT}"/>')
    return s


def cloud(tag=""):
    shapes = [("c", -38, 12, 34), ("c", 4, -14, 46), ("c", 48, 14, 32), ("r", -72, 12, 154, 40)]
    s = []
    for col, grow in ((LIGHT, 5), (WHITE, 0)):
        for sh in shapes:
            if sh[0] == "c":
                s.append(f'<circle cx="{sh[1]}" cy="{sh[2]}" r="{sh[3] + grow}" fill="{col}"/>')
            else:
                s.append(f'<rect x="{sh[1] - grow}" y="{sh[2] - grow}" width="{sh[3] + 2 * grow}" height="{sh[4] + 2 * grow}" rx="{20 + grow}" fill="{col}"/>')
    if tag:
        s.append(text(0, 30, tag, 20, OLIVE, 700))
    return s


def globe():
    g, gd = vgrad(SAGE, OLIVE)
    s = [f'<defs>{gd}</defs>', f'<circle r="72" fill="url(#{g})"/>']
    for rx in (24, 50):
        s.append(f'<ellipse rx="{rx}" ry="72" fill="none" stroke="{LIGHT}" stroke-width="2.5" opacity="0.8"/>')
    for y, rx in ((-36, 62), (0, 72), (36, 62)):
        s.append(f'<path d="M{-rx} {y} H{rx}" stroke="{LIGHT}" stroke-width="2.5" opacity="0.8"/>')
    for x, y in ((-30, -40), (38, -18), (10, 40), (-50, 20)):
        s.append(f'<circle cx="{x}" cy="{y}" r="7" fill="{AMBER}" stroke="{WHITE}" stroke-width="2.5"/>')
    return s


def cookie(r=70):
    m = uid("m")
    s = [f'<defs><mask id="{m}"><rect x="-100" y="-100" width="200" height="200" fill="white"/>'
         f'<circle cx="{r * 0.72}" cy="{-r * 0.72}" r="{r * 0.42}" fill="black"/>'
         f'<circle cx="{r * 0.98}" cy="{-r * 0.3}" r="{r * 0.2}" fill="black"/></mask></defs>',
         f'<g mask="url(#{m})"><circle r="{r}" fill="#C98F55"/><circle r="{r * 0.9}" fill="#DDAA70"/>']
    for x, y, sz in ((-30, -20, 9), (10, 10, 8), (-10, 38, 9), (32, 34, 7), (-42, 18, 6), (-8, -44, 7), (34, -8, 6)):
        s.append(f'<ellipse cx="{x * r / 70}" cy="{y * r / 70}" rx="{sz * r / 70}" ry="{sz * 0.8 * r / 70}" fill="{CHOC}"/>')
    s.append("</g>")
    return s


def shield(inner="check"):
    g, gd = vgrad(OLIVE, DEEP)
    s = [f'<defs>{gd}</defs>',
         f'<path d="M0 -80 L66 -54 V0 C66 44 34 68 0 80 C-34 68 -66 44 -66 0 V-54 Z" fill="url(#{g})"/>',
         f'<path d="M0 -64 L52 -44 V0 C52 34 26 54 0 64 Z" fill="{WHITE}" opacity="0.08"/>']
    if inner == "check":
        s.append(f'<path d="M-26 2 L-6 22 L30 -18" fill="none" stroke="{WHITE}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>')
    elif inner == "lock":
        s += [f'<g transform="translate(0 6) scale(0.55)">'] + lock(WHITE, OLIVE) + ["</g>"]
    elif inner == "user":
        s += [f'<circle cx="0" cy="-12" r="14" fill="{WHITE}"/>', f'<path d="M-26 30 a26 22 0 0 1 52 0 Z" fill="{WHITE}"/>']
    return s


def lock(body=AMBER, hole=NIGHT):
    return [f'<path d="M-30 -10 V-36 a30 30 0 0 1 60 0 V-10" fill="none" stroke="{SAGE if body == AMBER else body}" stroke-width="14"/>',
            f'<rect x="-48" y="-14" width="96" height="78" rx="14" fill="{body}"/>',
            f'<circle cx="0" cy="18" r="10" fill="{hole}"/>', f'<rect x="-4" y="20" width="8" height="22" rx="4" fill="{hole}"/>']


def key():
    return [f'<g transform="rotate(-35)"><circle cx="-42" cy="0" r="30" fill="{AMBER}"/><circle cx="-42" cy="0" r="12" fill="{WASH}"/>',
            f'<rect x="-14" y="-9" width="100" height="18" rx="6" fill="{AMBER}"/>',
            f'<rect x="54" y="5" width="12" height="22" rx="3" fill="{AMBER}"/><rect x="72" y="5" width="12" height="16" rx="3" fill="{AMBER}"/></g>']


def envelope(seal=True):
    s = [f'<rect x="-76" y="-50" width="152" height="100" rx="10" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
         f'<path d="M-76 50 L-12 2 M76 50 L12 2" stroke="{LIGHT}" stroke-width="3"/>',
         f'<path d="M-74 -46 L0 12 L74 -46" fill="{MIST}" stroke="{SAGE}" stroke-width="3" stroke-linejoin="round"/>']
    if seal:
        s.append(f'<circle cx="0" cy="8" r="14" fill="{OLIVE}"/>')
    return s


def gear(r=60, color=OLIVE):
    pts = []
    for i in range(48):
        a = i / 48 * 2 * math.pi
        rr = r if (i // 3) % 2 == 0 else r * 0.8
        pts.append(f"{rr * math.cos(a):.1f},{rr * math.sin(a):.1f}")
    return [f'<polygon points="{" ".join(pts)}" fill="{color}"/>', f'<circle r="{r * 0.36}" fill="{WASH}"/>']


def gears():
    return ['<g transform="translate(-22 10)">'] + gear(58, OLIVE) + ['</g><g transform="translate(46 -40)">'] + gear(34, SAGE) + ["</g>"]


def gauge(value=0.72, tag=""):
    a0, a1 = math.pi, math.pi * (1 - value)
    x1, y1 = 72 * math.cos(a1), -72 * math.sin(a1)
    s = [f'<path d="M-72 20 A72 72 0 0 1 72 20" fill="none" stroke="{MIST}" stroke-width="22" stroke-linecap="round" transform="translate(0 -20)"/>',
         f'<path d="M-72 0 A72 72 0 0 1 {x1:.1f} {y1:.1f}" fill="none" stroke="{OLIVE}" stroke-width="22" stroke-linecap="round"/>',
         f'<line x1="0" y1="0" x2="{x1 * 0.7:.1f}" y2="{y1 * 0.7:.1f}" stroke="{NIGHT}" stroke-width="7" stroke-linecap="round"/>',
         f'<circle r="11" fill="{NIGHT}"/>']
    if tag:
        s.append(text(0, 48, tag, 26, OLIVE, 700))
    return s


def chart(bars=(0.35, 0.55, 0.45, 0.8), threshold=None, bad=False):
    s = [f'<rect x="-88" y="-70" width="176" height="140" rx="14" fill="{WHITE}" stroke="{LIGHT}" stroke-width="2"/>',
         f'<rect x="-72" y="-54" width="70" height="10" rx="5" fill="{INK}" opacity="0.8"/>']
    bw = 136 / len(bars)
    for i, v in enumerate(bars):
        h = v * 90
        col = (CORAL if bad else OLIVE) if i == len(bars) - 1 else SAGE
        s.append(f'<rect x="{-68 + i * bw + bw * 0.18:.1f}" y="{56 - h:.1f}" width="{bw * 0.64:.1f}" height="{h:.1f}" rx="4" fill="{col}"/>')
    if threshold is not None:
        y = 56 - threshold * 90
        s.append(f'<path d="M-76 {y} H76" stroke="{CORAL}" stroke-width="3" stroke-dasharray="7 6"/>')
    return s


def doc(lines=5, seal=False, lock_it=False):
    s = [f'<path d="M-56 -76 H30 L56 -50 V76 H-56 Z" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
         f'<path d="M30 -76 V-50 H56" fill="{MIST}" stroke="{LIGHT}" stroke-width="3"/>',
         f'<rect x="-40" y="-50" width="50" height="10" rx="5" fill="{OLIVE}"/>']
    for i in range(lines):
        s.append(f'<rect x="-40" y="{-26 + i * 18}" width="{80 if i % 3 else 62}" height="8" rx="4" fill="{LIGHT}"/>')
    if seal:
        s += [f'<circle cx="30" cy="54" r="20" fill="{OLIVE}"/>', f'<path d="M20 54 l7 7 l13 -14" fill="none" stroke="{WHITE}" stroke-width="5" stroke-linecap="round"/>']
    if lock_it:
        s += ['<g transform="translate(30 46) scale(0.42)">'] + lock() + ["</g>"]
    return s


def docs():
    return ['<g transform="translate(26 -14) scale(0.85)">'] + doc(4) + ['</g><g transform="translate(-8 10) scale(0.85)">'] + doc(5) + ["</g>"]


def user(color=SAGE, scale=1.0):
    return [f'<g transform="scale({scale})"><circle cx="0" cy="-34" r="30" fill="{color}"/>',
            f'<path d="M-56 70 V52 a56 46 0 0 1 112 0 V70 Z" fill="{color}"/>',
            f'<circle cx="0" cy="-34" r="30" fill="{WHITE}" opacity="0.18"/></g>']


def users():
    return ['<g transform="translate(-48 12) scale(0.7)">'] + user(LIGHT) + ['</g><g transform="translate(48 12) scale(0.7)">'] + user(LIGHT) + \
           ['</g><g transform="translate(0 -4) scale(0.85)">'] + user(SAGE) + ["</g>"]


def chip():
    s = []
    for i in range(5):
        o = -48 + i * 24
        for x1, y1, x2, y2 in ((o, -62, o, -86), (o, 62, o, 86), (-62, o, -86, o), (62, o, 86, o)):
            s.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{SAGE}" stroke-width="7" stroke-linecap="round"/>')
    g, gd = vgrad(OLIVE, DEEP)
    s += [f'<defs>{gd}</defs>', f'<rect x="-64" y="-64" width="128" height="128" rx="16" fill="url(#{g})"/>',
          f'<rect x="-42" y="-42" width="84" height="84" rx="10" fill="none" stroke="{SAGE}" stroke-width="3"/>',
          text(0, 14, "AI", 40, WHITE, 700)]
    return s


def gate(closed=True):
    s = [f'<rect x="-78" y="-40" width="22" height="120" rx="6" fill="{DEEP}"/>',
         f'<rect x="56" y="-40" width="22" height="120" rx="6" fill="{DEEP}"/>',
         f'<rect x="-84" y="-52" width="34" height="18" rx="5" fill="{OLIVE}"/>', f'<rect x="50" y="-52" width="34" height="18" rx="5" fill="{OLIVE}"/>']
    arm = f'<g transform="rotate({0 if closed else -55} -67 0)">'
    arm += f'<rect x="-67" y="-10" width="146" height="20" rx="10" fill="{WHITE}" stroke="{OLIVE}" stroke-width="3"/>'
    for i in range(4):
        arm += f'<rect x="{-50 + i * 36}" y="-8" width="16" height="16" fill="{CORAL}"/>'
    arm += "</g>"
    s.append(arm)
    return s


def toggle(on=True):
    return [f'<rect x="-78" y="-38" width="156" height="76" rx="38" fill="{OLIVE if on else LIGHT}"/>',
            f'<circle cx="{38 if on else -38}" cy="0" r="30" fill="{WHITE}"/>',
            f'<path d="M-46 -8 l10 10 l18 -20" fill="none" stroke="{WHITE}" stroke-width="7" stroke-linecap="round" opacity="{1 if on else 0}"/>']


def flag():
    return [f'<rect x="-50" y="-80" width="10" height="160" rx="5" fill="{DEEP}"/>',
            f'<path d="M-40 -74 H52 L34 -44 L52 -14 H-40 Z" fill="{OLIVE}"/>']


def picture(w=150, h=110):
    x, y = -w / 2, -h / 2
    return [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
            f'<rect x="{x + 10}" y="{y + 10}" width="{w - 20}" height="{h - 20}" rx="6" fill="{MIST}"/>',
            f'<circle cx="{x + w * 0.72}" cy="{y + h * 0.32}" r="{h * 0.1}" fill="{AMBER}"/>',
            f'<path d="M{x + 10} {y + h - 10} L{x + w * 0.36} {y + h * 0.42} L{x + w * 0.56} {y + h * 0.66} L{x + w * 0.7} {y + h * 0.52} L{x + w - 10} {y + h - 10} Z" fill="{SAGE}"/>']


def pictures():
    return ['<g transform="translate(-40 24) scale(1)">'] + picture(150, 110) + ['</g><g transform="translate(38 -12) scale(0.72)">'] + picture(150, 110) + \
           ['</g><g transform="translate(78 -44) scale(0.46)">'] + picture(150, 110) + ["</g>"]


def cube(x, y, s, top=LIGHT, left=SAGE, right=OLIVE):
    h = s * 0.866
    return [f'<path d="M{x} {y - s} L{x + h} {y - s / 2} L{x} {y} L{x - h} {y - s / 2} Z" fill="{top}"/>',
            f'<path d="M{x - h} {y - s / 2} L{x} {y} V{y + s} L{x - h} {y + s / 2} Z" fill="{left}"/>',
            f'<path d="M{x} {y} L{x + h} {y - s / 2} V{y + s / 2} L{x} {y + s} Z" fill="{right}"/>']


def blocks():
    s = []
    for x, y, c in ((-36, 30, None), (36, 30, None), (0, 10, None), (0, -46, "hot")):
        s += cube(x, y, 36, top=AMBER if c else LIGHT, left="#C9952F" if c else SAGE, right="#B07F22" if c else OLIVE)
    return s


def queue(n=4):
    s = []
    for i in range(n):
        s += cube(-66 + i * 44, 20 - (i % 2) * 0, 24, LIGHT, SAGE, OLIVE)
    return s


def swatches():
    s = []
    for i, c in enumerate((LIGHT, SAGE, OLIVE, DEEP)):
        s.append(f'<g transform="rotate({-30 + i * 20} 0 70)"><rect x="-26" y="-74" width="52" height="144" rx="10" fill="{WHITE}" stroke="{LIGHT}" stroke-width="2"/>'
                 f'<rect x="-20" y="-68" width="40" height="88" rx="6" fill="{c}"/><circle cx="0" cy="52" r="6" fill="{LIGHT}"/></g>')
    return s


def calendar(mark=(2, 1)):
    s = [f'<rect x="-76" y="-64" width="152" height="140" rx="14" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
         f'<path d="M-76 -50 a14 14 0 0 1 14 -14 h124 a14 14 0 0 1 14 14 v16 h-152 z" fill="{OLIVE}"/>',
         f'<rect x="-44" y="-78" width="10" height="26" rx="5" fill="{DEEP}"/><rect x="34" y="-78" width="10" height="26" rx="5" fill="{DEEP}"/>']
    for r in range(3):
        for c in range(4):
            hot = (c, r) == mark
            s.append(f'<rect x="{-62 + c * 32}" y="{-22 + r * 30}" width="24" height="22" rx="5" fill="{AMBER if hot else MIST}"/>')
    return s


def signpost(code="301"):
    return [f'<rect x="-7" y="-84" width="14" height="168" rx="5" fill="{DEEP}"/>',
            f'<path d="M-10 -70 H66 L86 -50 L66 -30 H-10 Z" fill="{OLIVE}"/>',
            f'<path d="M10 -16 H-66 L-86 4 L-66 24 H10 Z" fill="{LIGHT}"/>',
            text(34, -42, code, 20, WHITE, 700), text(-40, 12, "old", 17, OLIVE, 700)]


def folder():
    return [f'<path d="M-82 -50 a10 10 0 0 1 10 -10 H-20 L-6 -44 H72 a10 10 0 0 1 10 10 V62 a10 10 0 0 1 -10 10 H-72 a10 10 0 0 1 -10 -10 Z" fill="{SAGE}"/>',
            f'<path d="M-82 -28 H82 V62 a10 10 0 0 1 -10 10 H-72 a10 10 0 0 1 -10 -10 Z" fill="{OLIVE}"/>'] + cube(-36, 22, 20) + cube(4, 22, 20, AMBER, "#C9952F", "#B07F22") + cube(44, 22, 20)


def magnifier():
    return [f'<line x1="34" y1="34" x2="78" y2="78" stroke="{DEEP}" stroke-width="20" stroke-linecap="round"/>',
            f'<circle cx="-10" cy="-10" r="58" fill="{WHITE}" stroke="{OLIVE}" stroke-width="14"/>',
            f'<path d="M-40 -24 a34 34 0 0 1 26 -20" fill="none" stroke="{LIGHT}" stroke-width="8" stroke-linecap="round"/>',
            f'<rect x="-38" y="-4" width="44" height="8" rx="4" fill="{SAGE}"/><rect x="-38" y="12" width="30" height="8" rx="4" fill="{SAGE}"/>']


def stopwatch():
    return [f'<rect x="-14" y="-92" width="28" height="18" rx="5" fill="{DEEP}"/>',
            f'<circle cx="0" cy="8" r="72" fill="{WHITE}" stroke="{OLIVE}" stroke-width="12"/>',
            f'<path d="M0 8 V-40 A48 48 0 0 1 41 32 Z" fill="{SAGE}" opacity="0.75"/>',
            f'<line x1="0" y1="8" x2="0" y2="-44" stroke="{NIGHT}" stroke-width="7" stroke-linecap="round"/>',
            f'<circle cx="0" cy="8" r="9" fill="{NIGHT}"/>']


def bell():
    return [f'<path d="M-56 40 C-44 24 -48 -14 -40 -30 C-32 -54 -14 -64 0 -64 C14 -64 32 -54 40 -30 C48 -14 44 24 56 40 Z" fill="{AMBER}"/>',
            f'<rect x="-66" y="38" width="132" height="14" rx="7" fill="#C9952F"/>', f'<circle cx="0" cy="64" r="14" fill="#C9952F"/>',
            f'<circle cx="0" cy="-70" r="8" fill="#C9952F"/>',
            f'<path d="M66 -52 a40 40 0 0 1 14 34 M-66 -52 a40 40 0 0 0 -14 34" fill="none" stroke="{SAGE}" stroke-width="6" stroke-linecap="round"/>']


def form(error=False):
    s = [f'<rect x="-74" y="-86" width="148" height="172" rx="14" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
         f'<rect x="-56" y="-68" width="70" height="12" rx="6" fill="{INK}" opacity="0.8"/>']
    for i in range(3):
        bad = error and i == 1
        s.append(f'<rect x="-56" y="{-42 + i * 36}" width="112" height="24" rx="6" fill="{WHITE}" stroke="{CORAL if bad else LIGHT}" stroke-width="{3 if bad else 2}"/>')
    s.append(f'<rect x="-56" y="54" width="70" height="20" rx="10" fill="{OLIVE}"/>')
    return s


def refresh():
    return [f'<path d="M-50 -10 A52 52 0 0 1 40 -36" fill="none" stroke="{OLIVE}" stroke-width="16" stroke-linecap="round"/>',
            f'<path d="M30 -64 L52 -32 L16 -24 Z" fill="{OLIVE}"/>',
            f'<path d="M50 10 A52 52 0 0 1 -40 36" fill="none" stroke="{SAGE}" stroke-width="16" stroke-linecap="round"/>',
            f'<path d="M-30 64 L-52 32 L-16 24 Z" fill="{SAGE}"/>']


def a11y():
    return [f'<circle r="74" fill="{OLIVE}"/>', f'<circle r="62" fill="none" stroke="{WHITE}" stroke-width="5"/>',
            f'<circle cx="0" cy="-34" r="11" fill="{WHITE}"/>',
            f'<path d="M-36 -14 H36 M0 -14 V14 L-18 46 M0 14 L18 46" fill="none" stroke="{WHITE}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>']


def keyboard(hot=(0, 1)):
    s = [f'<rect x="-104" y="-50" width="208" height="100" rx="14" fill="{NIGHT}"/>']
    for r in range(3):
        for c in range(8):
            if r == 1 and c == 0:
                s.append(f'<rect x="-94" y="{-40 + r * 30}" width="34" height="24" rx="5" fill="{AMBER}"/>')
                s.append(text(-77, -40 + r * 30 + 16, "Tab", 11, NIGHT, 700))
                continue
            x = -94 + c * 24 + (12 if r == 1 else 0)
            if x > 80:
                continue
            s.append(f'<rect x="{x}" y="{-40 + r * 30}" width="20" height="24" rx="5" fill="{DEEP}"/>')
    s.append(f'<rect x="-50" y="50" width="100" height="0" />')
    return s


def bubble(tag="DE"):
    return [f'<path d="M-60 -46 a14 14 0 0 1 14 -14 h92 a14 14 0 0 1 14 14 v62 a14 14 0 0 1 -14 14 h-56 l-26 24 v-24 h-10 a14 14 0 0 1 -14 -14 Z" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
            text(0, -2, tag, 34, OLIVE, 700)]


def equals():
    return [f'<circle r="54" fill="{OLIVE}"/>', f'<rect x="-26" y="-16" width="52" height="10" rx="5" fill="{WHITE}"/>',
            f'<rect x="-26" y="6" width="52" height="10" rx="5" fill="{WHITE}"/>']


def network():
    pts = [(-60, -40), (50, -56), (70, 30), (-20, 60), (-70, 30), (0, -4)]
    s = []
    for a, b in ((0, 5), (1, 5), (2, 5), (3, 5), (4, 5), (0, 1), (1, 2), (3, 4), (2, 3)):
        s.append(f'<line x1="{pts[a][0]}" y1="{pts[a][1]}" x2="{pts[b][0]}" y2="{pts[b][1]}" stroke="{SAGE}" stroke-width="4"/>')
    for i, (x, y) in enumerate(pts):
        s.append(f'<circle cx="{x}" cy="{y}" r="{18 if i == 5 else 12}" fill="{OLIVE if i == 5 else WHITE}" stroke="{OLIVE}" stroke-width="4"/>')
    return s


ICONS = {
    "laptop": laptop, "browser": browser, "phone": phone, "server": server, "database": database, "cloud": cloud,
    "globe": globe, "cookie": cookie, "shield": shield, "lock": lock, "key": key, "envelope": envelope, "gear": gears,
    "gauge": gauge, "chart": chart, "doc": doc, "docs": docs, "user": user, "users": users, "chip": chip, "gate": gate,
    "toggle": toggle, "flag": flag, "picture": picture, "pictures": pictures, "blocks": blocks, "queue": queue,
    "swatches": swatches, "calendar": calendar, "signpost": signpost, "folder": folder, "magnifier": magnifier,
    "stopwatch": stopwatch, "bell": bell, "form": form, "refresh": refresh, "a11y": a11y, "keyboard": keyboard,
    "bubble": bubble, "equals": equals, "network": network,
}


# --- badges ----------------------------------------------------------------------------

def badge(kind, x, y, label=""):
    if kind == "check":
        return [f'<circle cx="{x}" cy="{y}" r="22" fill="{OLIVE}" stroke="{WHITE}" stroke-width="4"/>',
                f'<path d="M{x - 9} {y} l6 7 l12 -13" fill="none" stroke="{WHITE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>']
    if kind == "cross":
        return [f'<circle cx="{x}" cy="{y}" r="22" fill="{CORAL}" stroke="{WHITE}" stroke-width="4"/>',
                f'<path d="M{x - 8} {y - 8} l16 16 m0 -16 l-16 16" stroke="{WHITE}" stroke-width="5" stroke-linecap="round"/>']
    if kind == "warn":
        return [f'<path d="M{x} {y - 24} L{x + 25} {y + 20} H{x - 25} Z" fill="{AMBER}" stroke="{WHITE}" stroke-width="4" stroke-linejoin="round"/>',
                text(x, y + 14, "!", 22, NIGHT, 700)]
    if kind == "lock":
        return [f'<circle cx="{x}" cy="{y}" r="24" fill="{WHITE}" stroke="{LIGHT}" stroke-width="3"/>',
                f'<g transform="translate({x} {y - 2}) scale(0.3)">'] + lock(OLIVE, WHITE) + ["</g>"]
    # pill
    w = len(label) * 11 + 30
    fill = CORAL if kind == "pill-bad" else (AMBER if kind == "pill-warn" else OLIVE)
    color = NIGHT if kind == "pill-warn" else WHITE
    return [f'<rect x="{x - w / 2}" y="{y - 17}" width="{w}" height="34" rx="17" fill="{fill}" stroke="{WHITE}" stroke-width="3"/>',
            text(x, y + 6, label, 16, color, 700)]
