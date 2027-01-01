"""Compile .bank sources (service pages, diagrams, case studies, questions), check them and write import files.

Usage: uv run --no-project bank.py <cert> <file.bank>...     format: BANK.md
Writes <name>.lib.js, .vis.js, .case.js and .q.js beside each source. Ids may refer to other files of the same call.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

import pj

sys.stdout.reconfigure(encoding="utf-8")
sys.path.insert(0, str(pj.SITE / "tools"))
import validate  # noqa: E402

FN = {"lib": "addLibrary", "vis": "addVisuals", "case": "addCases", "q": "addQuestions"}


class Source:
    """State while reading one .bank file; the key of a line picks its on_<key> method."""

    def __init__(self, prefix, docs):
        self.prefix, self.docs = prefix, docs
        self.out = {k: [] for k in FN}
        self.skill = self.visual = self.case = ""
        self.count = Counter()

    def on_svc(self, rest):
        head, name, category = pj.cells(rest)
        sid, *icon = head.split()
        self.out["lib"].append({"id": sid, "name": name, "category": category, "summary": "", "useWhen": [], "notWhen": [], "examTips": [],
                                "related": [], "docs": ""} | ({"icon": icon[0]} if icon else {}))

    def on_sum(self, rest):
        self.out["lib"][-1]["summary"] = rest

    def on_use(self, rest):
        self.out["lib"][-1]["useWhen"].append(rest)

    def on_not(self, rest):
        self.out["lib"][-1]["notWhen"].append(rest)

    def on_tip(self, rest):
        self.out["lib"][-1]["examTips"].append(rest)

    def on_rel(self, rest):
        self.out["lib"][-1]["related"] = rest.split()

    def on_doc(self, rest):
        assert " " not in rest, f"one link only: {rest}"
        self.out["lib"][-1]["docs"] = self.docs + rest

    def on_vis(self, rest):
        vid, title, *rows = pj.cells(rest)
        self.out["vis"].append({"id": vid, "kind": "compare", "title": title, "caption": "", "columns": [],
                                "rows": [{"label": x, "cells": []} | ({} if i else {"key": True}) for i, x in enumerate(rows)]})

    def on_vc(self, rest):
        v = self.out["vis"][-1]
        cid, label, *texts = pj.cells(rest)
        v["columns"].append({"id": cid, "label": label})
        for row, text in zip(v["rows"], texts, strict=True):
            row["cells"].append(text)

    def on_vn(self, rest):
        self.out["vis"][-1]["caption"] = rest

    def on_case(self, rest):
        self.case, title, summary = pj.cells(rest)
        self.out["case"].append({"id": self.case, "title": title, "summary": summary, "sections": []})

    def on_cs(self, rest):
        self.out["case"][-1]["sections"].append({"title": rest})

    def on_ct(self, rest):
        self.out["case"][-1]["sections"][-1].setdefault("text", []).append(rest)

    def on_ci(self, rest):
        self.out["case"][-1]["sections"][-1].setdefault("items", []).append(rest)

    def on_skill(self, rest):
        self.skill, *visual = rest.split()
        self.visual = visual[0] if visual else self.visual

    def on_q(self, rest):
        group = self.case or self.skill
        self.count[group] += 1
        q = {"id": f"{self.prefix}-q-{group}-{self.count[group]:02d}", "skill": self.skill, "type": "single", "question": rest, "options": [], "answer": [],
             "optionNotes": [], "hint": "", "explanation": "", "visual": {"use": self.visual, "map": []}, "refs": []}
        self.out["q"].append(q | ({"case": self.case} if self.case else {}))

    def on_a(self, rest, right=False):
        q = self.out["q"][-1]
        col, text, note = pj.cells(rest)
        q["answer"] += [len(q["options"])] if right else []
        q["options"].append(text)
        q["optionNotes"].append(("Correct: " if right else "Wrong: ") + note)
        q["visual"]["map"].append(None if col == "-" else col)
        q["type"] = "multi" if len(q["answer"]) > 1 else "single"

    def code(self, line):
        """A line that starts with ">" is code under the question or option above it."""
        q = self.out["q"][-1]
        group, at = (q["options"], -1) if q["options"] else (q, "question")
        text = group[at]
        group[at] = f"{text[:-3]}\n{line}```" if text.endswith("```") else f"{text}```{line}```"

    def on_right(self, rest):
        self.on_a(rest, right=True)

    def on_h(self, rest):
        self.out["q"][-1]["hint"] = rest

    def on_e(self, rest):
        self.out["q"][-1]["explanation"] = rest

    def on_l(self, rest):
        self.out["q"][-1]["library"] = rest.split()

    def on_qr(self, rest):
        self.out["q"][-1]["refs"] = [pj.link(self.docs, u) for u in rest.split()]


def read(path, prefix, docs):
    src = Source(prefix, docs)
    for no, raw in enumerate(Path(path).read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.startswith("#"):
            continue
        if raw.startswith(">"):
            src.code(raw[2:].rstrip())
            continue
        key, _, rest = raw.partition(" ")
        try:
            getattr(src, "on_" + key.replace("a!", "right"))(rest.strip())
        except (AttributeError, ValueError, IndexError) as e:
            raise SystemExit(f"{path}:{no}: {e!r}: {raw[:90]}")
    return src


def context(cert, sources):
    """What the validator needs to know, with the ids of these sources added."""
    data = validate.load_cert(pj.db(), cert)
    guide = data["setGuide"][0][1]

    def ids(key):
        return {x["id"]: x for x in data[FN[key]][0][1] + [x for s in sources for x in s.out[key]]}

    return {"skills": {s["id"]: {"domain": d["id"]} for d in guide["domains"] for t in d["tasks"] for s in t["skills"]}, "icons": validate.product_icons(),
            "visuals": ids("vis"), "library": ids("lib"), "cases": ids("case"), "oos": [], "docs": validate.DOCS[pj.cloud(cert)]}


def lint_question(q):
    out = [] if q["refs"] and q["hint"] and q["explanation"] else [f"{q['id']}: needs h, e and qr"]
    lens = [len(o) for o in q["options"]]
    if q["type"] == "single" and len(q["answer"]) == 1 and lens[q["answer"][0]] == max(lens) > 1.35 * sorted(lens)[-2]:
        out.append(f"{q['id']}: the right option is much longer than the others")
    return out


def lint_service(e, ctx):
    out = [f"{e['id']}: missing {k}" for k in ("summary", "useWhen", "notWhen", "examTips", "related", "docs") if not e[k]]
    out += [f"{e['id']}: unknown page {r}" for r in e["related"] if r not in ctx["library"]]
    return out + ([f"{e['id']}: unknown icon {e['icon']}"] if "icon" in e and e["icon"] not in ctx["icons"] else [])


def lint(src, ctx):
    """The validator's rules, plus missing parts and options that stand out by length."""
    validate.errors.clear()
    validate.warnings.clear()
    for v in src.out["vis"]:
        validate.check_visual(v["id"], v)
    for c in src.out["case"]:
        validate.check_case(c, src.out["q"])
    for q in src.out["q"]:
        validate.check_question(q, ctx)
    out = [e.split(" ", 1)[1].strip() for e in validate.errors + validate.warnings]
    out += [x for e in src.out["lib"] for x in lint_service(e, ctx)] + [x for q in src.out["q"] for x in lint_question(q)]
    return out + [f"not allowed: {m}" for m in set(re.findall(r"[–—…]|[\U0001F300-\U0001FAFF]", json.dumps(src.out, ensure_ascii=False)))]


def balance(questions):
    """How often the right option of a single question is the longest or the shortest."""
    singles = [([len(o) for o in q["options"]], q["answer"][0]) for q in questions if q["type"] == "single" and q["answer"]]
    if not singles:
        return "no questions"
    longest, shortest = [sum(n.index(f(n)) == a for n, a in singles) / len(singles) for f in (max, min)]
    return (f"{len(questions)} questions, {len(questions) - len(singles)} multiple response; "
            f"right option longest in {longest:.0%}, shortest in {shortest:.0%} of the single ones (each at most 40%)")


def main():
    cert, files = sys.argv[1], sys.argv[2:]
    docs, prefix = pj.DOCS[pj.cloud(cert)], cert.replace("-", "")
    sources = [read(f, prefix, docs) for f in files]
    ctx, failed = context(cert, sources), 0
    for f, src in zip(files, sources):
        problems = lint(src, ctx)
        failed += bool(problems)
        for end, fn in FN.items():
            if src.out[end]:
                Path(f).with_suffix(f".{end}.js").write_text(f"{fn}({json.dumps(src.out[end], indent=1, ensure_ascii=False)});\n", encoding="utf-8")
        counts = ", ".join(f"{len(v)} {k}" for k, v in src.out.items() if v)
        print(Path(f).stem, counts, "clean" if not problems else "\n  " + "\n  ".join(problems))
    print(balance([q for s in sources for q in s.out["q"]]))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
