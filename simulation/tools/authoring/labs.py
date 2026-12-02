"""Compile .lab sources (one objective: a lab, its diagram and 4 questions), check them and write import files.

Usage: uv run --no-project labs.py <cert> <file.lab>...     format: LABS.md
Writes <name>.lab.js, <name>.vis.js and <name>.q.js beside each source.
"""
import json
import re
import sys
import types
from pathlib import Path

import pj

sys.stdout.reconfigure(encoding="utf-8")
DOCS = "https://docs.aws.amazon.com/"
# Short prefix for the ids of each microcredential
PREFIX = {"mc-serverless": "srv", "mc-application-networking": "net", "mc-incident-response": "ir", "mc-agentic-ai": "aga",
          "mc-securing-agent-identities": "sai", "mc-databases-for-agentic-ai": "dba", "mc-data-streaming": "str",
          "mc-data-lakehouse": "lak", "mc-data-visualization": "viz", "mc-mlops": "mlo"}

VALIDATOR = pj.SITE / "tools" / "validate.py"
validate = types.ModuleType("validate")
validate.__file__ = str(VALIDATOR)
exec(compile(VALIDATOR.read_text(encoding="utf-8").rstrip().removesuffix("main()"), str(VALIDATOR), "exec"), validate.__dict__)

TASK = {"fix", "ok", "bad", "hint", "why"}
REAL = {"do": "steps", "see": "verify", "del": "cleanup"}


def cells(s):
    return [c.strip() for c in s.split("|")]


class Source:
    """State while reading one .lab file line by line."""

    def __init__(self, name, prefix):
        self.prefix = prefix
        self.lab = {"id": name, "skill": "", "title": "", "minutes": 0, "story": "", "evidence": [], "resources": [], "tasks": [],
                    "real": {"cost": "", "steps": [], "verify": [], "cleanup": []}, "refs": []}
        self.vis = {"id": f"{prefix}-{name}", "kind": "compare", "title": "", "caption": "", "columns": [],
                    "rows": [{"label": "Does", "key": True, "cells": []}, {"label": "Watch for", "cells": []}]}
        self.questions = []
        self.block = None  # where continuation lines go: (container, key)

    def line(self, raw):
        if raw.startswith("| ") or raw == "|":
            box, key = self.block
            box[key] = (box[key] + "\n" if box[key] else "") + raw[2:]
            return
        key, _, rest = raw.partition(" ")
        rest = rest.strip()
        self.block = None
        flags = key[1:] if key[0] in "oa" and set(key[1:]) <= {"*", "!"} else None
        if flags is not None and key[0] == "o":
            self.option(flags, rest)
        elif flags is not None:
            col, text, note = cells(rest)
            self.answer("!" in flags, None if col == "-" else col, text, note)
        elif key in ("skill", "title", "story"):
            self.lab[key] = rest
        elif key == "min":
            self.lab["minutes"] = int(rest)
        elif key == "ev":
            self.lab["evidence"].append({"title": rest, "text": ""})
            self.block = (self.lab["evidence"][-1], "text")
        elif key == "res":
            head, name, kind = cells(rest)
            rid, *icon = head.split()
            self.lab["resources"].append({"id": rid, "name": name, "kind": kind, "settings": []} | ({"icon": icon[0]} if icon else {}))
        elif key in ("set", "multi"):
            sid, label = cells(rest)
            self.lab["resources"][-1]["settings"].append({"id": sid, "label": label, "options": [], "value": [], "want": []} | ({"multi": True} if key == "multi" else {}))
        elif key == "task":
            self.lab["tasks"].append({"text": rest})
        elif key in TASK:
            self.lab["tasks"][-1][key] = rest.split() if key == "fix" else rest
        elif key == "cost":
            self.lab["real"]["cost"] = rest
        elif key in REAL:
            self.lab["real"][REAL[key]].append(rest)
        elif key == "r":
            self.lab["refs"] += [DOCS + u for u in rest.split()]
        elif key in ("vt", "vn"):
            self.vis["title" if key == "vt" else "caption"] = rest
        elif key == "vc":
            cid, label, does, watch = cells(rest)
            self.vis["columns"].append({"id": cid, "label": label})
            self.vis["rows"][0]["cells"].append(does)
            self.vis["rows"][1]["cells"].append(watch)
        elif key == "q":
            n = len(self.questions) + 1
            self.questions.append({"id": f"{self.prefix}-q-{self.lab['skill']}-{n:02d}", "skill": self.lab["skill"], "type": "single", "question": rest,
                                   "options": [], "answer": [], "optionNotes": [], "hint": "", "explanation": "",
                                   "visual": {"use": self.vis["id"], "map": []}, "refs": []})
        elif key in ("h", "e"):
            self.questions[-1]["hint" if key == "h" else "explanation"] = rest
        elif key == "qr":
            self.questions[-1]["refs"] = [DOCS + u for u in rest.split()]
        else:
            raise ValueError(f"unknown key {key}")

    def option(self, flags, text):
        s = self.lab["resources"][-1]["settings"][-1]
        i = len(s["options"])
        s["options"].append(text)
        s["value"] += [i] if "*" in flags else []
        s["want"] += [i] if "!" in flags else []
        self.block = (s["options"], i)

    def answer(self, right, col, text, note):
        q = self.questions[-1]
        q["answer"] += [len(q["options"])] if right else []
        q["options"].append(text)
        q["optionNotes"].append(("Correct: " if right else "Wrong: ") + note)
        q["visual"]["map"].append(col)
        q["type"] = "multi" if len(q["answer"]) > 1 else "single"


def read(path, prefix):
    src = Source(Path(path).stem, prefix)
    for no, raw in enumerate(Path(path).read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.startswith("#"):
            continue
        try:
            src.line(raw)
        except (ValueError, IndexError, KeyError, TypeError) as e:
            raise SystemExit(f"{path}:{no}: {e!r}: {raw[:90]}")
    return src


def context(cert, src):
    """What the site validator needs to know, with this source's own diagram added."""
    con = pj.db()
    guide = json.loads(con.execute("SELECT json FROM guides WHERE cert=?", (cert,)).fetchone()[0])
    skills = {s["id"]: {"domain": d["id"]} for d in guide["domains"] for t in d["tasks"] for s in t["skills"]}
    return {"skills": skills, "icons": validate.product_icons(), "visuals": {src.vis["id"]: src.vis}, "library": set(), "oos": []}


def lint(src, ctx):
    """The validator's rules plus what makes a lab worth solving."""
    validate.errors.clear()
    lab = src.lab
    validate.check_lab(lab, ctx)
    validate.check_visual("diagram", src.vis)
    for q in src.questions:
        validate.check_question(q, ctx)
    out = [e.removeprefix("ERROR ") for e in validate.errors]
    settings = [s for r in lab["resources"] for s in r["settings"]]
    counts = {"tasks": (len(lab["tasks"]), 3, 5), "resources": (len(lab["resources"]), 2, 6), "settings": (len(settings), 7, 14),
              "evidence": (len(lab["evidence"]), 2, 4), "story words": (len(lab["story"].split()), 50, 110), "refs": (len(lab["refs"]), 3, 9),
              "questions": (len(src.questions), 4, 4), "diagram columns": (len(src.vis["columns"]), 3, 5),
              "steps": (len(lab["real"]["steps"]), 4, 12), "cleanup": (len(lab["real"]["cleanup"]), 1, 8)}
    out += [f"{k}: {n} ({lo}-{hi})" for k, (n, lo, hi) in counts.items() if not lo <= n <= hi]
    right = sum(sorted(s["value"]) == sorted(s["want"]) for s in settings)
    if right < 2:
        out.append(f"only {right} settings are already right; at least 2, so the learner must read the evidence")
    if not any(q["type"] == "multi" for q in src.questions):
        out.append("one of the 4 questions must be multiple response: (Select TWO.)")
    for q in src.questions:
        if q["type"] == "single" and len(q["options"]) == 4:
            lens = [len(o) for o in q["options"]]
            if lens[q["answer"][0]] == max(lens) and max(lens) > 1.35 * sorted(lens)[-2]:
                out.append(f"{q['id']}: the right option is much longer than the others")
        if not q["refs"] or not q["hint"] or not q["explanation"]:
            out.append(f"{q['id']}: needs h, e and qr")
    text = json.dumps([lab, src.vis, src.questions], ensure_ascii=False)
    out += [f"not allowed: {m}" for m in set(re.findall(r"[–—…]|[\U0001F300-\U0001FAFF]", text))]
    return out


def main():
    cert, files = sys.argv[1], sys.argv[2:]
    failed, longest, shortest, singles = 0, 0, 0, 0
    for f in files:
        src = read(f, PREFIX[cert])
        problems = lint(src, context(cert, src))
        for end, fn, items in [("lab", "addLabs", [src.lab]), ("vis", "addVisuals", [src.vis]), ("q", "addQuestions", src.questions)]:
            Path(f).with_suffix(f".{end}.js").write_text(f"{fn}({json.dumps(items, indent=1, ensure_ascii=False)});\n", encoding="utf-8")
        for q in src.questions:
            if q["type"] == "single" and q["answer"]:
                singles += 1
                lens = [len(o) for o in q["options"]]
                longest += lens.index(max(lens)) == q["answer"][0]
                shortest += lens.index(min(lens)) == q["answer"][0]
        failed += bool(problems)
        print(src.lab["id"], "clean" if not problems else "\n  " + "\n  ".join(problems))
    print(f"right option is the longest in {longest} and the shortest in {shortest} of {singles} single questions (each at most 40%)")
    sys.exit(1 if failed or singles and max(longest, shortest) > 0.4 * singles and singles > 9 else 0)


main()
