# /// script
# requires-python = ">=3.12"
# dependencies = ["pillow", "numpy", "imageio-ffmpeg"]
# ///
"""Render a certification's explainer (motion graphics, about 2 minutes) to video/. Texts live in video_specs.py.

Usage:
  uv run tools/make_video.py --cert clf-c02             render video/clf-c02-explainer.mp4 (with 8-bit sound) and its poster
  uv run tools/make_video.py --cert clf-c02 --still 5 30  save frames at those seconds as PNGs in video/stills/clf-c02/
"""
import argparse
import re
import subprocess
import tempfile
from functools import cache
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont

import chiptune
from video_specs import SPECS

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "video"
W, H, FPS = 1280, 720, 30
FONTS = Path("C:/Windows/Fonts")
FADE = 0.45

C = {
    "bg": (19, 18, 29), "surface": (28, 27, 42), "surface2": (38, 36, 57), "text": (236, 233, 246),
    "muted": (166, 162, 189), "line": (106, 100, 146), "shade": (8, 7, 14), "dot": (27, 26, 41),
    "accent": (144, 148, 255), "accent_soft": (42, 40, 88), "ok": (87, 201, 138), "warn": (240, 176, 74),
    "hud": (8, 7, 14),
}


def paint(cloud: str):
    """Take the colors of a cloud from its dark-mode block in style.css, and redraw the background with them."""
    global BG
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    block = re.search(rf"\[data-cloud={cloud}\] {{([^}}]*--line:[^}}]*)}}", css)[1]
    for name, color in re.findall(r"--([\w-]+): #(\w{6})", block):
        C[name.replace("-", "_")] = tuple(bytes.fromhex(color))
    BG = background()


@cache
def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / name), size)


def sans(s): return font("segoeui.ttf", s)
def bold(s): return font("segoeuib.ttf", s)
def mono(s): return font("CascadiaMono.ttf", s)


def load_glyphs() -> dict[str, list[str]]:
    """Read the site's 5x7 pixel font from js/pixelfont.js."""
    src = (ROOT / "js/pixelfont.js").read_text(encoding="utf-8")
    pat = r"""^\s*(?:'(.)'|"(.)"|([A-Z0-9])):\s*'([.#|]+)'"""
    return {a or b or c: rows.split("|") for a, b, c, rows in re.findall(pat, src, re.M)}


GLYPHS = load_glyphs()


def pixel_width(txt: str) -> int:
    """Width of a line in font pixels, with 1 pixel between characters."""
    return sum(len(GLYPHS.get(ch.upper(), GLYPHS["?"])[0]) + 1 for ch in txt) - 1


def clamp(x): return max(0.0, min(1.0, x))
def ease(x): return 1 - (1 - clamp(x)) ** 3
def prog(t, start, dur): return ease((t - start) / dur)
def lerp(a, b, x): return a + (b - a) * x


def wrap(text: str, fnt, width: int) -> list[str]:
    """Split text into lines that fit the width."""
    lines, cur = [], ""
    for word in text.split():
        test = f"{cur} {word}".strip()
        if fnt.getlength(test) <= width or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = word
    return lines + [cur] if cur else lines


class Canvas:
    """Drawing helpers on one frame, with alpha blending."""

    def __init__(self, img):
        self.img = img
        self.d = ImageDraw.Draw(img, "RGBA")

    def text(self, xy, txt, fnt, c="text", a=1.0, anchor="la"):
        self.d.text(xy, txt, font=fnt, fill=(*C[c], int(255 * clamp(a))), anchor=anchor)

    def para(self, xy, txt, fnt, width, c="text", a=1.0, gap=1.35):
        x, y = xy
        for line in wrap(txt, fnt, width):
            self.text((x, y), line, fnt, c, a)
            y += int(fnt.size * gap)
        return y

    def rect(self, box, c, a=1.0):
        self.d.rectangle(box, fill=(*C[c], int(255 * clamp(a))))

    def panel(self, box, fill="surface", edge="line", shadow=8):
        """Notched pixel frame like the site's .card: outline without corners plus a hard drop shadow."""
        x0, y0, x1, y1 = map(int, box)
        if shadow:
            self.rect((x0 + shadow, y0 + shadow, x1 + shadow, y1 + shadow), "shade")
        self.rect((x0, y0 - 3, x1, y1 + 3), edge)
        self.rect((x0 - 3, y0, x1 + 3, y1), edge)
        self.rect((x0, y0, x1, y1), fill)

    def pixel(self, xy, txt, scale, c="text", a=1.0, anchor="l", reveal=None):
        """Draw text in the pixel font. reveal (0..1) shows characters one by one."""
        width = pixel_width(txt)
        x, y = xy
        if anchor == "c":
            x -= width * scale // 2
        shown = len(txt) if reveal is None else int(len(txt) * clamp(reveal) + 0.999)
        for ch in txt[:shown]:
            rows = GLYPHS.get(ch.upper(), GLYPHS["?"])
            for r, row in enumerate(rows):
                for col, bit in enumerate(row):
                    if bit == "#":
                        px, py = x + col * scale, y + r * scale
                        self.rect((px, py, px + scale - 1, py + scale - 1), c, a)
            x += (len(rows[0]) + 1) * scale
        return width * scale


def title(cv, t, txt, sub=None):
    """Scene heading: pixel title with a bullet and a dithered rule, like the site's h2."""
    cv.rect((70, 62, 84, 76), "accent")
    w = cv.pixel((100, 56), txt, 4, reveal=prog(t, 0, 0.6))
    for x in range(110 + w, int(lerp(110 + w, 1210, prog(t, 0.2, 0.8))), 8):
        cv.rect((x, 68, x + 3, 71), "line")
    if sub:
        cv.text((100, 100), sub, sans(22), "muted", prog(t, 0.4, 0.6))


def caption(cv, t, dur, lines):
    """HUD caption bar at the bottom; lines is a list of (start_second, text)."""
    cur = [txt for start, txt in lines if t >= start]
    if not cur:
        return
    cv.rect((0, 650, W, H), "hud")
    cv.rect((0, 650, W, 652), "line")
    cv.text((W // 2, 685), cur[-1], sans(24), "text", 1.0, anchor="mm")


# ---------- scenes: each draws one frame at local time t from the selected spec S ----------

S: dict = {}


def s_intro(cv, t):
    code = S["code"]
    cv.text((W // 2, 170), f"{S.get('cloud', 'aws').upper()} CERTIFICATION EXPLAINED"[: int(t * 22)], mono(22), "accent", anchor="mm")
    for i, ch in enumerate(code):
        p = prog(t, 0.8 + i * 0.12, 0.5)
        if p > 0:
            x = W // 2 - pixel_width(code) * 16 // 2 + sum((len(GLYPHS[c][0]) + 1) * 16 for c in code[:i])
            cv.pixel((x + 8, 238 + 8), ch, 16, "shade")
            cv.pixel((x, int(lerp(170, 238, p))), ch, 16, "accent" if ch in "-" else "text", p)
    cv.text((W // 2, 400), S["name"], bold(34), "text", prog(t, 2.4, 0.8), anchor="mm")
    chips = S["chips"]
    widths = [int(mono(18).getlength(c.upper())) + 36 for c in chips]
    x = (W - sum(widths) - 30 * (len(chips) - 1)) // 2
    for i, chip in enumerate(chips):
        p = prog(t, 4 + i * 0.35, 0.5)
        if p <= 0:
            continue
        w = widths[i]
        y = int(lerp(500, 470, p))
        cv.panel((x, y, x + w, y + 44), "surface2", "accent", 4)
        cv.text((x + w // 2, y + 22), chip.upper(), mono(18), "text", p, anchor="mm")
        x += w + 30


def s_who(cv, t):
    title(cv, t, "WHO IT IS FOR", "The target candidate, from the official exam guide")
    for i, (head, body) in enumerate(S["who"]):
        p = prog(t, 0.8 + i * 0.6, 0.7)
        if p <= 0:
            continue
        x = int(lerp(W + 50, 100 + i * 370, p))
        cv.panel((x, 190, x + 330, 560))
        cv.rect((x, 190, x + 330, 250), "accent_soft")
        cv.pixel((x + 24, 207), str(i + 1), 4, "accent")
        cv.text((x + 70, 220), head, mono(20), "text", anchor="lm")
        cv.para((x + 24, 280), body, sans(24), 285)
    caption(cv, t, 13, S["who_captions"])


STEP = 1.9


def s_validates(cv, t):
    steps = S["validates"]
    n = len(steps)
    title(cv, t, "WHAT IT VALIDATES", S["validates_sub"])
    active = min(n - 1, int(max(0, t - 0.8) / STEP))
    gap = min(300, 1056 // (n - 1))
    x0, y = (W - gap * (n - 1)) // 2, 230
    half = 60 if n > 4 else 100
    cv.rect((x0, y + 38, x0 + gap * (n - 1), y + 44), "surface2")
    cv.rect((x0, y + 38, x0 + gap * (n - 1) * clamp((t - 0.8) / (STEP * (n - 1))), y + 44), "accent")
    for i, (name, _) in enumerate(steps):
        x = x0 + i * gap
        on = t > 0.8 + i * STEP
        cv.panel((x - half, y, x + half, y + 82), "accent_soft" if i == active and on else "surface",
                 "accent" if on else "line", 6)
        cv.text((x, y + 41), name, mono(20), "text" if on else "muted", anchor="mm")
    if t > 0.8:
        name, desc = steps[active]
        p = prog(t, 0.8 + active * STEP, 0.4)
        cv.panel((110, 380, 1170, 580), "surface")
        cv.text((140, 410), f"{active + 1} / {n}  {name}", mono(22), "accent", p)
        cv.para((140, 455), desc, sans(32), 1000, "text", p)
    caption(cv, t, 0, S["validates_captions"])


def per_domain() -> float:
    """Seconds for each domain: shorter if there are more than six."""
    return 4.6 if len(S["domains"]) <= 6 else 3.4


def s_domains(cv, t):
    domains = S["domains"]
    ranges = S.get("ranges") or [f"{w}%" for _, w, _ in domains]  # Microsoft publishes a range per domain
    n, top = len(domains), max(w for _, w, _ in domains)
    row, dy, size = (110, 26, 24) if n <= 4 else (90, 26, 24) if n == 5 else (78, 22, 22)
    bar_y = dy + 38 if n <= 5 else dy + 30
    title(cv, t, S["domains_title"], "Share of scored content per domain")
    if n > 6:
        row, dy, size, bar_y = 460 // n, 0, 19, 27
    bar_h = 18 if n <= 6 else 12
    active = min(n - 1, int(max(0, t - 3) / per_domain()))
    for i, (name, weight, _) in enumerate(domains):
        y = 170 + i * row
        p = prog(t, 0.6 + i * 0.35, 1.0)
        hi = t > 3 and i == active
        if n <= 6:
            cv.text((100, y), f"DOMAIN {i + 1}", mono(18), "accent" if hi else "muted", p)
        cv.text((100, y + dy), name, bold(size), "text", p)
        cv.rect((100, y + bar_y, 100 + 520, y + bar_y + bar_h), "surface2")
        bar = int(520 * weight / top * p)
        for x in range(100, 100 + bar, 10):
            cv.rect((x, y + bar_y, min(x + 7, 100 + bar), y + bar_y + bar_h), "accent" if hi or t <= 3 else "line")
        cv.text((640, y + bar_y + bar_h // 2), ranges[i] if "ranges" in S else f"{round(weight * p)}%", mono(26 if n <= 6 else 20), "text", p, anchor="lm")
    if t > 3:
        name, weight, tasks = domains[active]
        p = prog(t, 3 + active * per_domain(), 0.4)
        cv.panel((760, 170, 1180, 590), "surface", "accent")
        cv.text((790, 200), f"DOMAIN {active + 1}  -  {ranges[active]}", mono(20), "accent", p)
        y = cv.para((790, 240), name, bold(28), 360, "text", p)
        y += 16
        for j, task in enumerate(tasks):
            q = prog(t, 3.3 + active * per_domain() + j * 0.3, 0.4)
            cv.rect((790, y + 10, 802, y + 22), "accent", q)
            y = cv.para((820, y), task, sans(23), 330, "text", q) + 18
    caption(cv, t, 0, S["domains_captions"])


def s_new(cv, t):
    new = S["new"]
    title(cv, t, f"NEW IN {S['code'].split('-')[1]}", new["sub"])
    for i, (head, body) in enumerate(new["items"]):
        p = prog(t, 0.7 + i * 0.5, 0.5)
        if p <= 0:
            continue
        col, row = i % 3, i // 3
        x = 100 + col * 365 + (182 if row else 0)
        y = 175 + row * 200
        grow = int(80 * (1 - p))
        cv.panel((x + grow, y + grow, x + 330 - grow, y + 160 - grow), "surface", "accent")
        if p > 0.6:
            cv.text((x + 24, y + 26), head, mono(22), "accent")
            cv.para((x + 24, y + 66), body, sans(23), 285)
    cv.text((W // 2, 610), new["note"], sans(24), "muted", prog(t, 4.5, 0.8), anchor="mm")
    caption(cv, t, 14, new["captions"])


def s_format(cv, t):
    q, u = S["questions"], S.get("unscored", 0)
    title(cv, t, "EXAM FORMAT", S["format_sub"])
    filled = int(q * clamp((t - 0.6) / 2.2))
    unscored = {int((k + 0.5) * q / u) for k in range(u)}
    dim = t > 4
    cols = max(13, -(-q // 5))
    step = min(40, 520 // cols)
    size = step * 3 // 4
    for i in range(filled):
        x, y = 100 + (i % cols) * step, 200 + (i // cols) * step
        cv.rect((x, y, x + size, y + size), "surface2" if dim and i in unscored else "accent")
    cv.text((100, 420), S.get("questions_label", f"{q} QUESTIONS"), mono(30), "text", prog(t, 2.6, 0.5))
    cv.text((100, 462), S.get("questions_sub") or f"{S['scored']} scored + {u} unscored (not identified)", sans(24), "muted", prog(t, 4, 0.5))
    cv.text((100, 510), S["minutes_label"], mono(30), "text", prog(t, 5, 0.5))
    types = [("MULTIPLE CHOICE", "1 correct of 4 options", 4, {1}), ("MULTIPLE RESPONSE", "2+ correct of 5+ options; select all of them", 5, {0, 3})][:S.get("types", 2)]
    for i, (head, body, n, good) in enumerate(types):
        p = prog(t, 6.5 + i * 1.5, 0.5)
        if p <= 0:
            continue
        y = 190 + i * 190
        x = int(lerp(1300, 690, p))
        cv.panel((x, y, x + 490, y + 160))
        cv.text((x + 24, y + 22), head, mono(20), "accent")
        cv.text((x + 24, y + 56), body, sans(21), "text")
        for k in range(n):
            lit = k in good and t > 7.3 + i * 1.5
            cv.rect((x + 24 + k * 60, y + 100, x + 70 + k * 60, y + 136), "ok" if lit else "surface2")
    cv.text((935, 600), S.get("answer_note", "No penalty for guessing: answer every question."), sans(23), "warn", prog(t, 11, 0.6), anchor="mm")
    caption(cv, t, 16, [(0.5, S.get("questions_caption") or f"{q} questions. {u} of them are unscored and you cannot tell which."),
                        (6.5, S.get("types_caption", "Two question types: multiple choice and multiple response.")),
                        (11, S.get("answer_caption", "Unanswered questions count as wrong, so never leave one blank."))])


def s_score(cv, t):
    passing, low = S["pass"], S.get("min", 100)
    title(cv, t, "SCORING", f"Scaled score from {low} to 1,000")
    cx, cy, r = 420, 470, 240
    for k in range(0, 181, 6):
        val = low + (1000 - low) * k / 180
        p0 = np.deg2rad(180 - k)
        c = "ok" if val >= passing else "surface2"
        x1, y1 = cx + r * np.cos(p0), cy - r * np.sin(p0)
        x2, y2 = cx + (r - 36) * np.cos(p0), cy - (r - 36) * np.sin(p0)
        cv.d.line((x1, y1, x2, y2), fill=(*C[c], 255), width=10)
    score = lerp(low, passing, prog(t, 1, 3.5))
    ang = np.deg2rad(180 - (score - low) / (1000 - low) * 180)
    cv.d.line((cx, cy, cx + (r - 50) * np.cos(ang), cy - (r - 50) * np.sin(ang)), fill=(*C["text"], 255), width=8)
    cv.rect((cx - 14, cy - 14, cx + 14, cy + 14), "accent")
    cv.text((cx - r, cy + 30), str(low), mono(20), "muted", anchor="mm")
    cv.text((cx + r, cy + 30), "1000", mono(20), "muted", anchor="mm")
    passed = score >= passing - 0.5
    cv.pixel((cx, cy - 130), f"{int(score)}", 8, "ok" if passed else "text", anchor="c")
    cv.text((cx, cy - 160), "PASS" if passed else "", mono(22), "ok", anchor="mm")
    notes = S.get("score_notes") or [f"Minimum passing score: {passing}", "Compensatory: pass the exam overall, not each domain",
             "Scaled scores keep exam forms of different difficulty fair"]
    for i, n in enumerate(notes):
        p = prog(t, 5 + i * 1.2, 0.5)
        if p > 0:
            cv.panel((760, 200 + i * 125, 1180, 300 + i * 125), "surface", "line", 6)
            cv.para((785, 222 + i * 125), n, sans(24), 375, "text", p)
    caption(cv, t, 12, [(0.5, f"Your result is a scaled score between {low} and 1,000."), (5, f"Score {passing} or more overall and you pass.")])


def s_target(cv, t):
    """Scoring without a published pass mark: a bar in percent with this simulator's own target."""
    title(cv, t, "SCORING", S["score_sub"])
    goal = S["target"]
    done = lerp(0, goal, prog(t, 1, 3.5))
    for k in range(50):
        x = 140 + k * 20
        cv.rect((x, 260, x + 15, 330), ("ok" if done >= goal - 0.5 else "accent") if k * 2 < done else "surface2")
    x = 140 + goal * 10
    cv.rect((x - 3, 240, x + 1, 350), "warn", prog(t, 3, 0.5))
    cv.text((x, 218), f"OUR TARGET {goal}%", mono(22), "warn", prog(t, 3, 0.5), anchor="mm")
    cv.text((140, 368), "0%", mono(20), "muted", anchor="mm")
    cv.text((1135, 368), "100%", mono(20), "muted", anchor="mm")
    for i, n in enumerate(S["score_notes"]):
        p = prog(t, 5 + i * 1.2, 0.5)
        if p > 0:
            cv.panel((100 + i * 365, 420, 430 + i * 365, 560), "surface", "line", 6)
            cv.para((122 + i * 365, 442), n, sans(23), 290, "text", p)
    caption(cv, t, 12, S["score_captions"])


def s_dates(cv, t):
    events = S["dates"]
    n = len(events)
    title(cv, t, "KEY DATES", S["dates_sub"])
    y = 300
    gap = 960 // max(n - 1, 1)
    cv.rect((120, y - 3, int(lerp(120, 1160, prog(t, 0.5, 1.5))), y + 3), "line")
    for i, (date, text) in enumerate(events):
        p = prog(t, 1 + i * 0.8, 0.5)
        if p <= 0:
            continue
        x = 160 + i * gap
        cv.rect((x - 12, y - 12, x + 12, y + 12), "ok" if i == n - 1 else "accent")
        cv.text((x, y - 50), date, mono(22), "text", p, anchor="mm")
        cv.para((x - 130, y + 34), text, sans(21), 260, "muted", p)
    p = prog(t, 4.5, 0.6)
    if S.get("beta") and p > 0:
        head, body = S["beta"]
        cv.panel((160, 480, 1120, 590), "surface", "warn")
        cv.text((190, 505), head, mono(22), "warn", p)
        cv.text((190, 545), body, sans(24), "text", p)
    caption(cv, t, 11, S["dates_captions"])


def s_outro(cv, t):
    title(cv, t, "PRACTICE HERE", "Everything in this simulator runs offline in your browser")
    tiles = [("EXAM", f"Timed {S['questions']}-question mock exams"), ("PRACTICE", "Hints, explanations, and a diagram for every miss"),
             ("PROJECTS", S["projects"]), ("LEARN", S["learn"])]
    for i, (head, body) in enumerate(tiles):
        p = prog(t, 0.6 + i * 0.4, 0.5)
        if p <= 0:
            continue
        x = 100 + i * 275
        y = int(lerp(260, 190, p))
        cv.panel((x, y, x + 245, y + 230))
        cv.text((x + 22, y + 24), head, mono(22), "accent")
        cv.para((x + 22, y + 66), body, sans(23), 205)
    if t > 3.5 and int(t * 2) % 2 == 0:
        cv.pixel((W // 2, 520), "PRESS START", 7, "accent", anchor="c")
    caption(cv, t, 9, [(0.5, "Study by domain, then test yourself under exam conditions."), (4, f"Good luck on the {S['code']} exam!")])


SCENES: list = []
TOTAL = 0


def use(slug: str):
    """Select a certification's spec and build its scene list; scene lengths follow the number of steps and domains."""
    global SCENES, TOTAL
    S.clear()
    S.update(SPECS[slug])
    paint(S.get("cloud", "aws"))
    validates = round(0.8 + STEP * len(S["validates"]) + 2.5)
    domains = round(3 + per_domain() * len(S["domains"]) + 0.6)
    SCENES = [(s_intro, 10), (s_who, 13), (s_validates, validates), (s_domains, domains)]
    SCENES += [(s_new, 14)] if S.get("new") else []
    SCENES += [(s_format, 16), (s_target if "target" in S else s_score, 12), (s_dates, 11), (s_outro, 9)]
    TOTAL = sum(d for _, d in SCENES)


def background() -> Image.Image:
    """Night background with the site's 16 px dot grid."""
    img = Image.new("RGB", (W, H), C["bg"])
    d = ImageDraw.Draw(img)
    for x in range(0, W, 16):
        for y in range(0, H, 16):
            d.rectangle((x, y, x + 1, y + 1), fill=C["dot"])
    return img


BG: Image.Image


def frame(sec: float) -> Image.Image:
    """Render the frame at a global time in seconds, with a fade at each scene edge."""
    start = 0.0
    for fn, dur in SCENES:
        if sec < start + dur or fn is SCENES[-1][0]:
            t = sec - start
            img = BG.copy()
            fn(Canvas(img), t)
            fade = clamp(min(t / FADE, (dur - t) / FADE))
            return img if fade >= 1 else Image.blend(BG, img, fade)
        start += dur


def scene_start(fn) -> float:
    """Global start second of a scene."""
    start = 0.0
    for f, dur in SCENES:
        if f is fn:
            return start
        start += dur


def audio_cues() -> dict[str, list[float]]:
    """Sound effect times: a blip per scene change, a coin when the gauge reaches the pass mark, a chime on PRESS START."""
    return {"scene": [scene_start(fn) for fn, _ in SCENES[1:]],
            "coin": [scene_start(s_target if "target" in S else s_score) + 4.2], "start": [scene_start(s_outro) + 3.5]}


def render_frames(path: Path):
    """Encode all frames to a silent MP4."""
    writer = imageio_ffmpeg.write_frames(str(path), (W, H), fps=FPS, codec="libx264", quality=8,
                                         pix_fmt_out="yuv420p", macro_block_size=16)
    writer.send(None)
    for i in range(int(TOTAL * FPS)):
        writer.send(np.asarray(frame(i / FPS)).tobytes())
        if i % (FPS * 10) == 0:
            print(f"{i // FPS:>4}s / {TOTAL}s", flush=True)
    writer.close()


def render(slug: str):
    """Render frames and soundtrack, then mux them into video/<slug>-explainer.mp4 with a poster image."""
    OUT.mkdir(exist_ok=True)
    path = OUT / f"{slug}-explainer.mp4"
    with tempfile.TemporaryDirectory() as tmp:
        silent, wav = Path(tmp) / "silent.mp4", Path(tmp) / "audio.wav"
        render_frames(silent)
        chiptune.write_wav(wav, chiptune.soundtrack(TOTAL, audio_cues()))
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", str(silent), "-i", str(wav),
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", str(path)],
                       check=True)
    frame(5.5).save(OUT / f"{slug}-explainer.jpg", quality=90)
    print(f"wrote {path} ({TOTAL}s with 8-bit soundtrack)")


def stills(slug: str, secs: list[float]):
    folder = OUT / "stills" / slug
    folder.mkdir(parents=True, exist_ok=True)
    for s in secs:
        frame(s).save(folder / f"t{s:06.1f}.png")
    print(f"wrote {len(secs)} stills to {folder}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--cert", default="mla-c02", choices=sorted(SPECS))
    parser.add_argument("--still", type=float, nargs="+", help="save frames at these seconds instead of rendering")
    args = parser.parse_args()
    use(args.cert)
    if args.still:
        stills(args.cert, args.still)
    else:
        render(args.cert)


if __name__ == "__main__":
    main()
