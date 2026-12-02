# /// script
# requires-python = ">=3.12"
# dependencies = ["pillow", "numpy", "imageio-ffmpeg"]
# ///
"""Render a microcredential's explainer (about 1 minute) to video/. The texts come from its guide in data/content.db.

Usage:
  uv run tools/make_lab_video.py serverless [agentic-ai ...]      render video/<slug>-explainer.mp4 and its poster
  uv run tools/make_lab_video.py serverless --still 5 30          save frames at those seconds in video/stills/<slug>/
"""
import argparse
import json
import sqlite3

import make_video as mv
from make_video import S, W, bold, caption, clamp, lerp, mono, pixel_width, prog, sans, title

STEP = 3.0
RULES = [("LIVE AWS", "You work in an AWS environment that AWS prepares for you."),
         ("NO QUESTIONS", "No multiple choice. You fix and build things in the console."),
         ("GUIDANCE", "You get guidance, but no step-by-step solutions."),
         ("RANDOM", "The challenges are randomized."),
         ("NO PAUSE", "It can't be paused. If you leave, you start again."),
         ("25 DAYS", "After a failed attempt you wait 25 days.")]


def guides() -> dict[str, dict]:
    """Guides of all microcredentials by URL slug."""
    con = sqlite3.connect(f"file:{mv.ROOT / 'data/content.db'}?mode=ro", uri=True)
    rows = [json.loads(j) for (j,) in con.execute("SELECT json FROM guides WHERE cert LIKE 'mc-%'")]
    return {g["code"].lower().replace(" ", "-"): g for g in rows}


def s_intro(cv, t):
    code = S["code"].upper()
    scale = min(14, 1140 // pixel_width(code))
    cv.text((W // 2, 170), "AWS MICROCREDENTIAL EXPLAINED"[: int(t * 22)], mono(22), "accent", anchor="mm")
    y = 290 - 7 * scale // 2
    cv.pixel((W // 2 + scale // 2, y + scale // 2), code, scale, "shade", anchor="c", reveal=prog(t, 0.8, 1.4))
    cv.pixel((W // 2, y), code, scale, "text", anchor="c", reveal=prog(t, 0.8, 1.4))
    cv.text((W // 2, 400), S["exam"], bold(34), "text", prog(t, 2.2, 0.8), anchor="mm")
    chips = [f"{S['lab']['minutes']} MINUTES", "HANDS-ON LAB", "FREE ON SKILL BUILDER"]
    widths = [int(mono(18).getlength(c)) + 36 for c in chips]
    x = (W - sum(widths) - 30 * (len(chips) - 1)) // 2
    for i, (chip, w) in enumerate(zip(chips, widths)):
        p = prog(t, 3.2 + i * 0.35, 0.5)
        if p > 0:
            top = int(lerp(500, 470, p))
            cv.panel((x, top, x + w, top + 44), "surface2", "accent", 4)
            cv.text((x + w // 2, top + 22), chip, mono(18), "text", p, anchor="mm")
        x += w + 30


def s_rules(cv, t):
    title(cv, t, "HOW THE LAB WORKS", f"{S['lab']['minutes']} minutes in a real AWS console")
    for i, (head, body) in enumerate(RULES):
        p = prog(t, 0.7 + i * 1.1, 0.5)
        if p <= 0:
            continue
        x, y = 100 + i % 3 * 365, int(lerp(40, 0, p)) + 170 + i // 3 * 220
        cv.panel((x, y, x + 335, y + 180), "surface", "warn" if i > 3 else "accent")
        cv.text((x + 24, y + 24), head, mono(22), "warn" if i > 3 else "accent", p)
        cv.para((x + 24, y + 68), body, sans(24), 290, "text", p)
    caption(cv, t, 0, [(0.5, "You show what you can do, not what you can recognise."), (6, "Prepare well: after a fail, the next attempt is 25 days away.")])


def s_challenges(cv, t):
    skills = S["domains"][0]["tasks"][0]["skills"]
    n = len(skills)
    title(cv, t, f"{n} OBJECTIVES", "From the public AWS page of this microcredential")
    active = min(n - 1, int(max(0, t - 0.8) / STEP))
    gap, y = 150, 220
    x0 = (W - gap * (n - 1)) // 2
    cv.rect((x0, y + 38, x0 + gap * (n - 1), y + 44), "surface2")
    cv.rect((x0, y + 38, x0 + gap * (n - 1) * clamp((t - 0.8) / (STEP * (n - 1))), y + 44), "accent")
    for i in range(n):
        x, on = x0 + i * gap, t > 0.8 + i * STEP
        cv.panel((x - 42, y, x + 42, y + 82), "accent_soft" if i == active and on else "surface", "accent" if on else "line", 6)
        cv.pixel((x, y + 27), str(i + 1), 4, "text" if on else "muted", anchor="c")
    if t > 0.8:
        p = prog(t, 0.8 + active * STEP, 0.4)
        cv.panel((110, 370, 1170, 590), "surface")
        cv.text((140, 400), f"{active + 1} / {n}  {skills[active]['short'].upper()}", mono(22), "accent", p)
        cv.para((140, 448), skills[active]["text"], sans(32), 1000, "text", p)
    caption(cv, t, 0, [(0.5, "Each objective is one challenge area of the lab.")])


def s_services(cv, t):
    title(cv, t, "SERVICES", "Know where their settings are in the console")
    x, y, shown = 100, 180, 0
    for name in S["lab"]["services"]:
        w = int(bold(24).getlength(name)) + 48
        if x + w > 1180:
            x, y = 100, y + 88
        p = prog(t, 0.5 + shown * 0.25, 0.4)
        if p > 0:
            cv.panel((x, y, x + w, y + 60), "surface2", "line", 5)
            cv.text((x + w // 2, y + 30), name, bold(24), "text", p, anchor="mm")
        x, shown = x + w + 26, shown + 1
    caption(cv, t, 0, [(0.5, "These services are named on the AWS page of the lab.")])


def s_outro(cv, t):
    n = len(S["domains"][0]["tasks"][0]["skills"])
    title(cv, t, "PRACTICE HERE", "Everything in this simulator runs offline in your browser")
    tiles = [("LABS", f"{n} broken systems to repair, with hints and reasons"), ("TIMED RUN", f"All labs in {S['lab']['minutes']} minutes, without hints"),
             ("PROJECTS", f"{n} architectures, told scene by scene"), ("PRACTICE", "Short questions on every objective")]
    for i, (head, body) in enumerate(tiles):
        p = prog(t, 0.6 + i * 0.4, 0.5)
        if p <= 0:
            continue
        x, y = 100 + i * 275, int(lerp(260, 190, p))
        cv.panel((x, y, x + 245, y + 230))
        cv.text((x + 22, y + 24), head, mono(22), "accent")
        cv.para((x + 22, y + 66), body, sans(23), 205)
    if t > 3.5 and int(t * 2) % 2 == 0:
        cv.pixel((W // 2, 520), "PRESS START", 7, "accent", anchor="c")
    caption(cv, t, 0, [(0.5, "Repair the labs first, then run them against the clock."), (4, "Good luck in the lab!")])


def use(guide: dict):
    """Select a guide and hand this file's scenes to the shared renderer."""
    S.clear()
    S.update(guide)
    mv.paint("aws")
    challenges = round(0.8 + STEP * len(guide["domains"][0]["tasks"][0]["skills"]) + 1)
    mv.SCENES = [(s_intro, 8), (s_rules, 12), (s_challenges, challenges), (s_services, 9), (s_outro, 9)]
    mv.TOTAL = sum(d for _, d in mv.SCENES)
    mv.audio_cues = lambda: {"scene": [mv.scene_start(fn) for fn, _ in mv.SCENES[1:]], "start": [mv.scene_start(s_outro) + 3.5]}


def main():
    every = guides()
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("slug", nargs="+", choices=sorted(every))
    parser.add_argument("--still", type=float, nargs="+", help="save frames at these seconds instead of rendering")
    args = parser.parse_args()
    for slug in args.slug:
        use(every[slug])
        mv.stills(slug, args.still) if args.still else mv.render(slug)


main()
