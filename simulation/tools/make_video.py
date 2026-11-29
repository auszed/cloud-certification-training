# /// script
# requires-python = ">=3.12"
# dependencies = ["pillow", "numpy", "imageio-ffmpeg"]
# ///
"""Render the MLA-C02 explainer (motion graphics, about 2 minutes) to video/.

Usage:
  uv run tools/make_video.py                 render video/mla-c02-explainer.mp4 (with 8-bit sound) and its poster
  uv run tools/make_video.py --still 5 30    save frames at those seconds as PNGs in video/stills/
"""
import re
import subprocess
import sys
import tempfile
from functools import cache
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont

import chiptune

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


# ---------- scenes: each draws one frame at local time t ----------

def s_intro(cv, t):
    cv.text((W // 2, 170), "AWS CERTIFICATION EXPLAINED"[: int(t * 22)], mono(22), "accent", anchor="mm")
    for i, ch in enumerate("MLA-C02"):
        p = prog(t, 0.8 + i * 0.12, 0.5)
        if p > 0:
            x = W // 2 - pixel_width("MLA-C02") * 16 // 2 + sum((len(GLYPHS[c][0]) + 1) * 16 for c in "MLA-C02"[:i])
            cv.pixel((x + 8, 238 + 8), ch, 16, "shade")
            cv.pixel((x, int(lerp(170, 238, p))), ch, 16, "accent" if ch in "-" else "text", p)
    cv.text((W // 2, 400), "AWS Certified Machine Learning Engineer - Associate", bold(34), "text", prog(t, 2.4, 0.8), anchor="mm")
    chips = ["Associate level", "Traditional ML and generative AI", "Beta from September 2026"]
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
    cards = [
        ("1+ YEAR ON AWS", "At least 1 year using Amazon SageMaker AI, Amazon Bedrock, and other AWS services for ML engineering."),
        ("A RELATED ROLE", "At least 1 year as a backend developer, DevOps developer, data engineer, or data scientist."),
        ("ML AND GENAI", "Experience with both traditional machine learning and generative AI."),
    ]
    for i, (head, body) in enumerate(cards):
        p = prog(t, 0.8 + i * 0.6, 0.7)
        if p <= 0:
            continue
        x = int(lerp(W + 50, 100 + i * 370, p))
        cv.panel((x, 190, x + 330, 560))
        cv.rect((x, 190, x + 330, 250), "accent_soft")
        cv.pixel((x + 24, 207), str(i + 1), 4, "accent")
        cv.text((x + 70, 220), head, mono(20), "text", anchor="lm")
        cv.para((x + 24, 280), body, sans(24), 285)
    caption(cv, t, 13, [(0.5, "Who is this exam for?"), (4, "Hands-on ML engineers who build on AWS every day."),
                        (9, "You need both classic ML and generative AI experience.")])


def s_validates(cv, t):
    title(cv, t, "WHAT IT VALIDATES", "Seven abilities, end to end")
    steps = [
        ("DATA", "Ingest, transform, validate, and prepare data for AI and ML modeling."),
        ("MODELS", "Select modeling approaches, train models, tune hyperparameters, analyze performance, and manage model versions."),
        ("DEPLOY", "Choose deployment infrastructure and endpoints, provision compute, and configure auto scaling."),
        ("CI/CD", "Set up CI/CD pipelines to automate the orchestration of AI and ML workflows."),
        ("AGENTS", "Build agentic workflows and maintain observability to optimize efficiency and cost."),
        ("MONITOR", "Monitor models, agentic workflows, data, and infrastructure to detect issues."),
        ("SECURE", "Secure AI and ML systems with access controls, compliance features, and best practices."),
    ]
    step_dur = 1.9
    active = min(6, int(max(0, t - 0.8) / step_dur))
    x0, gap, y = 110, 176, 230
    line_end = x0 + gap * 6 * clamp((t - 0.8) / (step_dur * 6))
    cv.rect((x0, y + 38, x0 + gap * 6, y + 44), "surface2")
    cv.rect((x0, y + 38, line_end, y + 44), "accent")
    for i, (name, _) in enumerate(steps):
        x = x0 + i * gap
        on = t > 0.8 + i * step_dur
        cv.panel((x - 60, y, x + 60, y + 82), "accent_soft" if i == active and on else "surface",
                 "accent" if on else "line", 6)
        cv.text((x, y + 41), name, mono(20), "text" if on else "muted", anchor="mm")
    if t > 0.8:
        name, desc = steps[active]
        p = prog(t, 0.8 + active * step_dur, 0.4)
        cv.panel((110, 380, 1170, 580), "surface")
        cv.text((140, 410), f"{active + 1} / 7  {name}", mono(22), "accent", p)
        cv.para((140, 455), desc, sans(32), 1000, "text", p)
    caption(cv, t, 16, [(0.5, "The exam checks the full ML lifecycle on AWS."),
                        (8, "From raw data to secure, monitored, cost-aware AI systems.")])


DOMAINS = [
    ("Data Preparation for ML and AI", 28, ["Collect and store data", "Transform data and engineer features", "Validate data quality and manage bias"]),
    ("ML Model and FM Development", 24, ["Choose modeling approaches", "Train, fine-tune, and customize models", "Analyze and evaluate performance"]),
    ("Deployment and Orchestration", 24, ["Manage deployment infrastructure", "Provision and configure resources", "Automate CI/CD pipelines for MLOps"]),
    ("Operating, Monitoring, and Securing", 24, ["Monitor inference and performance", "Optimize infrastructure cost and performance", "Secure workloads and endpoints"]),
]


def s_domains(cv, t):
    title(cv, t, "FOUR DOMAINS", "Share of scored content per domain")
    active = min(3, int(max(0, t - 3) / 4.6))
    for i, (name, weight, _) in enumerate(DOMAINS):
        y = 170 + i * 110
        p = prog(t, 0.6 + i * 0.35, 1.0)
        hi = t > 3 and i == active
        cv.text((100, y), f"DOMAIN {i + 1}", mono(18), "accent" if hi else "muted", p)
        cv.text((100, y + 26), name, bold(24), "text", p)
        cv.rect((100, y + 64, 100 + 520, y + 82), "surface2")
        bar = int(520 * weight / 28 * p)
        for x in range(100, 100 + bar, 10):
            cv.rect((x, y + 64, min(x + 7, 100 + bar), y + 82), "accent" if hi or t <= 3 else "line")
        cv.text((640, y + 73), f"{round(weight * p)}%", mono(26), "text", p, anchor="lm")
    if t > 3:
        name, weight, tasks = DOMAINS[active]
        p = prog(t, 3 + active * 4.6, 0.4)
        cv.panel((760, 170, 1180, 590), "surface", "accent")
        cv.text((790, 200), f"DOMAIN {active + 1}  -  {weight}%", mono(20), "accent", p)
        y = cv.para((790, 240), name, bold(28), 360, "text", p)
        y += 16
        for j, task in enumerate(tasks):
            q = prog(t, 3.3 + active * 4.6 + j * 0.3, 0.4)
            cv.rect((790, y + 10, 802, y + 22), "accent", q)
            y = cv.para((820, y), f"{active + 1}.{j + 1} {task}", sans(23), 330, "text", q) + 18
    caption(cv, t, 22, [(0.5, "Four domains, each with three task statements."),
                        (3, "Data preparation carries the most weight: 28%."),
                        (8, "Model development, deployment, and operations: 24% each.")])


def s_new(cv, t):
    title(cv, t, "NEW IN C02", "What changed compared with MLA-C01")
    items = [("GENERATIVE AI", "Build and deploy GenAI: RAG and fine-tuning"), ("AGENTIC AI", "Orchestrate AI agents and complex workflows"),
             ("FMS AND LLMS", "Select, customize, and operate large models"), ("AMAZON BEDROCK", "Expanded coverage of Bedrock capabilities"),
             ("RESPONSIBLE AI", "Across traditional ML and generative AI")]
    for i, (head, body) in enumerate(items):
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
    cv.text((W // 2, 610), "Domain structure unchanged; skills updated to current practice.", sans(24), "muted", prog(t, 4.5, 0.8), anchor="mm")
    caption(cv, t, 14, [(0.5, "Version C02 adds generative and agentic AI."), (7, "Expect questions on Amazon Bedrock, RAG, agents, and responsible AI.")])


def s_format(cv, t):
    title(cv, t, "EXAM FORMAT", "Standard exam, expected to match MLA-C01")
    filled = int(65 * clamp((t - 0.6) / 2.2))
    unscored = {3, 8, 12, 17, 22, 26, 31, 35, 40, 44, 49, 53, 57, 60, 63}
    dim = t > 4
    for i in range(65):
        if i >= filled:
            break
        x, y = 100 + (i % 13) * 40, 200 + (i // 13) * 40
        c = "surface2" if dim and i in unscored else "accent"
        cv.rect((x, y, x + 30, y + 30), c)
    cv.text((100, 420), "65 QUESTIONS", mono(30), "text", prog(t, 2.6, 0.5))
    cv.text((100, 462), "50 scored + 15 unscored (not identified)", sans(24), "muted", prog(t, 4, 0.5))
    cv.text((100, 510), "130 MINUTES (EXPECTED)", mono(30), "text", prog(t, 5, 0.5))
    types = [("MULTIPLE CHOICE", "1 correct of 4 options", 4, {1}), ("MULTIPLE RESPONSE", "2+ correct of 5+ options; select all of them", 5, {0, 3})]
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
    cv.text((935, 600), "No penalty for guessing: answer every question.", sans(23), "warn", prog(t, 11, 0.6), anchor="mm")
    caption(cv, t, 16, [(0.5, "65 questions. 15 of them are unscored and you cannot tell which."),
                        (6.5, "Two question types: multiple choice and multiple response."),
                        (11, "Unanswered questions count as wrong, so never leave one blank.")])


def s_score(cv, t):
    title(cv, t, "SCORING", "Scaled score from 100 to 1,000")
    cx, cy, r = 420, 470, 240
    for k in range(0, 181, 6):
        val = 100 + 900 * k / 180
        p0 = np.deg2rad(180 - k)
        c = "ok" if val >= 720 else "surface2"
        x1, y1 = cx + r * np.cos(p0), cy - r * np.sin(p0)
        x2, y2 = cx + (r - 36) * np.cos(p0), cy - (r - 36) * np.sin(p0)
        cv.d.line((x1, y1, x2, y2), fill=(*C[c], 255), width=10)
    score = lerp(100, 720, prog(t, 1, 3.5))
    ang = np.deg2rad(180 - (score - 100) / 900 * 180)
    cv.d.line((cx, cy, cx + (r - 50) * np.cos(ang), cy - (r - 50) * np.sin(ang)), fill=(*C["text"], 255), width=8)
    cv.rect((cx - 14, cy - 14, cx + 14, cy + 14), "accent")
    cv.text((cx - r, cy + 30), "100", mono(20), "muted", anchor="mm")
    cv.text((cx + r, cy + 30), "1000", mono(20), "muted", anchor="mm")
    cv.pixel((cx, cy - 130), f"{int(score)}", 8, "ok" if score >= 719.5 else "text", anchor="c")
    cv.text((cx, cy - 160), "PASS" if score >= 719.5 else "", mono(22), "ok", anchor="mm")
    notes = ["Minimum passing score: 720", "Compensatory: pass the exam overall, not each domain",
             "Scaled scores keep exam forms of different difficulty fair"]
    for i, n in enumerate(notes):
        p = prog(t, 5 + i * 1.2, 0.5)
        cv.panel((760, 200 + i * 125, 1180, 300 + i * 125), "surface", "line", 6) if p > 0 else None
        if p > 0:
            cv.para((785, 222 + i * 125), n, sans(24), 375, "text", p)
    caption(cv, t, 12, [(0.5, "Your result is a scaled score between 100 and 1,000."), (5, "Score 720 or more overall and you pass.")])


def s_dates(cv, t):
    title(cv, t, "KEY DATES", "From the beta to general availability")
    events = [("2026-09-01", "Beta registration opens; exam guide released"), ("2026-09-28", "Last day for MLA-C01 in English"),
              ("2026-09-29", "Beta (ME1-C02) delivery begins"), ("2027-01-14", "GA in all languages; MLA-C01 retired")]
    y = 300
    cv.rect((120, y - 3, int(lerp(120, 1160, prog(t, 0.5, 1.5))), y + 3), "line")
    for i, (date, text) in enumerate(events):
        p = prog(t, 1 + i * 0.8, 0.5)
        if p <= 0:
            continue
        x = 160 + i * 320
        cv.rect((x - 12, y - 12, x + 12, y + 12), "accent" if i < 3 else "ok")
        cv.text((x, y - 50), date, mono(22), "text", p, anchor="mm")
        cv.para((x - 130, y + 34), text, sans(21), 260, "muted", p)
    p = prog(t, 4.5, 0.6)
    if p > 0:
        cv.panel((160, 480, 1120, 590), "surface", "warn")
        cv.text((190, 505), "BETA EXAM ME1-C02", mono(22), "warn", p)
        cv.text((190, 545), "85 questions  |  170 minutes  |  $75 USD  |  English only  |  Pearson VUE", sans(24), "text", p)
    caption(cv, t, 11, [(0.5, "The beta runs from September 2026; GA starts on 14 January 2027."),
                        (4.5, "The beta is longer and cheaper, with extra unscored questions.")])


def s_outro(cv, t):
    title(cv, t, "PRACTICE HERE", "Everything in this simulator runs offline in your browser")
    tiles = [("EXAM", "Timed 65-question mock exams"), ("PRACTICE", "Hints, explanations, and a diagram for every miss"),
             ("PROJECTS", "51 hands-on AWS solution walkthroughs"), ("LEARN", "Lessons, visual explainers, and a service library")]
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
    caption(cv, t, 9, [(0.5, "Study by domain, then test yourself under exam conditions."), (4, "Good luck on the MLA-C02 exam!")])


SCENES = [(s_intro, 10), (s_who, 13), (s_validates, 16), (s_domains, 22), (s_new, 14),
          (s_format, 16), (s_score, 12), (s_dates, 11), (s_outro, 9)]
TOTAL = sum(d for _, d in SCENES)


def background() -> Image.Image:
    """Night background with the site's 16 px dot grid."""
    img = Image.new("RGB", (W, H), C["bg"])
    d = ImageDraw.Draw(img)
    for x in range(0, W, 16):
        for y in range(0, H, 16):
            d.rectangle((x, y, x + 1, y + 1), fill=C["dot"])
    return img


BG = background()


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
    """Sound effect times: a blip per scene change, a coin when the gauge reaches 720, a chime on PRESS START."""
    return {"scene": [scene_start(fn) for fn, _ in SCENES[1:]],
            "coin": [scene_start(s_score) + 4.2], "start": [scene_start(s_outro) + 3.5]}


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


def render():
    """Render frames and soundtrack, then mux them into video/mla-c02-explainer.mp4."""
    OUT.mkdir(exist_ok=True)
    path = OUT / "mla-c02-explainer.mp4"
    with tempfile.TemporaryDirectory() as tmp:
        silent, wav = Path(tmp) / "silent.mp4", Path(tmp) / "audio.wav"
        render_frames(silent)
        chiptune.write_wav(wav, chiptune.soundtrack(TOTAL, audio_cues()))
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", str(silent), "-i", str(wav),
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", str(path)],
                       check=True)
    frame(5.5).save(OUT / "mla-c02-explainer.jpg", quality=90)
    print(f"wrote {path} ({TOTAL}s with 8-bit soundtrack)")


def stills(secs: list[float]):
    folder = OUT / "stills"
    folder.mkdir(parents=True, exist_ok=True)
    for s in secs:
        frame(s).save(folder / f"t{s:06.1f}.png")
    print(f"wrote {len(secs)} stills to {folder}")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--still"]:
        stills([float(a) for a in sys.argv[2:]])
    else:
        render()
