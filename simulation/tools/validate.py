# /// script
# requires-python = ">=3.12"
# dependencies = ["pyyaml"]
# ///
"""Validate simulator content per certification, plus the catalog and roles. Run: uv run tools/validate.py [--cert <id>] [--strict]"""
import ast
import difflib
import json
import re
import sqlite3
import sys
from collections import Counter, defaultdict
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent / "data"
DB = ROOT / "content.db"
# items.kind in content.db -> the content function the front end calls with that list
KINDS = {"visual": "addVisuals", "library": "addLibrary", "lesson": "addLessons", "explainer": "addExplainers",
         "explainer_stub": "addExplainerStubs", "project": "addProjects", "project_stub": "addProjectStubs", "lab": "addLabs", "case": "addCases",
         "code": "addCodeDrills"}
# Official documentation of each cloud; every fact links there.
DOCS = {"aws": ("https://docs.aws.amazon.com/",), "azure": ("https://learn.microsoft.com/en-us/", "https://docs.github.com/en/"),
        "gcp": ("https://docs.cloud.google.com/", "https://cloud.google.com/"), "databricks": ("https://docs.databricks.com/", "https://spark.apache.org/docs/latest/", "https://mlflow.org/docs/latest/")}
# Question bank target per domain, by certification; certifications without targets only get the per-skill check.
TARGETS = {"mla-c02": {1: 120, 2: 104, 3: 104, 4: 104}}
GUIDE_FIELDS = ["exam", "code", "domains", "formats", "outOfScope"]
MICRO_FIELDS = ["exam", "code", "domains", "lab", "outOfScope"]  # hands-on microcredentials have a lab instead of an exam
MIN_PER_SKILL = 4
REMOVED_KEYWORDS = ["SageMaker Neo", "bring your own container", "BYOC"]
EXERCISE_TYPES = {"sort", "blanks", "trace", "build", "flaw", "order", "complete", "pick"}

errors, warnings = [], []
CERT = ""


def err(where, msg):
    errors.append(f"ERROR {CERT}{where}: {msg}")


def warn(where, msg):
    warnings.append(f"WARN  {CERT}{where}: {msg}")


def connect():
    """Open content.db read-only."""
    return sqlite3.connect(f"file:{DB.as_posix()}?mode=ro", uri=True)


def rows(con, sql, *args):
    return [json.loads(r[0]) for r in con.execute(sql, args)]


def cert_ids(con):
    """Credentials that have content (a guide) in content.db."""
    return [r[0] for r in con.execute("SELECT cert FROM guides ORDER BY cert")]


def load_catalog(con):
    """Return {function name: [(source, payload)]} for the catalog and roles."""
    return {"addCertifications": [("certifications", rows(con, "SELECT json FROM certifications ORDER BY pos"))],
            "addRoles": [("roles", rows(con, "SELECT json FROM roles ORDER BY pos"))]}


# One kind of item of a credential, after the items its cloud shares (the same query as ITEMS_SQL in server/src/db.rs).
ITEMS_SQL = """SELECT json FROM items WHERE kind = ?1 AND cert IN (?2,
    (SELECT REPLACE(json_extract(json, '$.cloud'), 'aws', '') FROM certifications WHERE id = ?2)) ORDER BY cert = ?2, pos"""


def load_cert(con, cid):
    """Return {function name: [(source, payload)]} for one credential, shared items included, in load order."""
    data = defaultdict(list)
    data["setGuide"].append(("guide", rows(con, "SELECT json FROM guides WHERE cert = ?", cid)[0]))
    data["addQuestions"].append(("questions", rows(con, "SELECT json FROM questions WHERE cert = ? ORDER BY pos", cid)))
    for kind, fn in KINDS.items():
        data[fn].append((kind, rows(con, ITEMS_SQL, kind, cid)))
    return data


def visual_ids(v):
    """Element ids a visual exposes for answer maps."""
    if v["kind"] == "flow":
        return {n["id"] for n in v["nodes"]}
    if v["kind"] == "compare":
        return {c["id"] for c in v["columns"]}
    ids, stack = set(), [v["root"]]
    while stack:
        n = stack.pop()
        if "leaf" in n:
            ids.add(n["id"])
        else:
            stack.extend([b["to"] for b in n["branches"]] if "branches" in n else [n["yes"], n["no"]])
    return ids


def check_visual(where, v):
    kind = v.get("kind")
    if kind not in {"flow", "decision", "compare"}:
        return err(where, f"unknown visual kind {kind!r}")
    if kind == "flow" and v.get("focus") and v["focus"] not in visual_ids(v):
        err(where, f"focus {v['focus']!r} is not a node")
    if kind == "compare":
        for r in v["rows"]:
            if len(r["cells"]) != len(v["columns"]):
                err(where, f"row {r['label']!r} has {len(r['cells'])} cells for {len(v['columns'])} columns")


def out_of_scope_patterns(guide):
    pats = []
    for names in guide["outOfScope"].values():
        for name in names:
            base = re.sub(r"\s*\(.*\)", "", name).strip()
            pats.append((name, re.compile(r"\b" + re.escape(base) + r"\b")))
            inner = re.search(r"\(([^)]+)\)", name)
            if inner:
                pats.append((name, re.compile(r"\b" + re.escape(inner.group(1)) + r"\b")))
    return pats


def check_question(q, ctx):
    where = q.get("id", "?")
    for field in ["id", "skill", "type", "question", "options", "answer", "hint", "explanation", "optionNotes", "visual", "refs"]:
        if field not in q:
            err(where, f"missing {field}")
            return
    if q["skill"] not in ctx["skills"]:
        return err(where, f"unknown skill {q['skill']}")
    n, ans = len(q["options"]), q["answer"]
    if len(set(ans)) != len(ans) or any(not 0 <= i < n for i in ans):
        err(where, "answer indices invalid")
    if q["type"] == "single":
        if n != 4 or len(ans) != 1:
            err(where, f"single needs 4 options and 1 answer (has {n}/{len(ans)})")
    elif q["type"] == "multi":
        words = {2: "TWO", 3: "THREE"}
        if n < 5 or len(ans) not in words:
            err(where, f"multi needs 5+ options and 2-3 answers (has {n}/{len(ans)})")
        elif f"(Select {words[len(ans)]}.)" not in q["question"]:
            err(where, f"stem must contain (Select {words.get(len(ans))}.)")
    else:
        err(where, f"unknown type {q['type']}")
    if len(q["optionNotes"]) != n:
        err(where, "optionNotes length differs from options")
    if len(set(o.strip().lower() for o in q["options"])) != n:
        err(where, "duplicate options")
    vis = q["visual"]
    spec = {**ctx["visuals"].get(vis.get("use"), {}), **vis} if "use" in vis else vis
    if "use" in vis and vis["use"] not in ctx["visuals"]:
        err(where, f"unknown shared visual {vis['use']}")
    else:
        check_visual(where, spec)
        ids = visual_ids(spec)
        if len(spec.get("map", [])) != n:
            err(where, "visual.map length differs from options")
        for m in spec.get("map", []):
            if m is not None and m not in ids:
                err(where, f"visual.map id {m!r} not in visual")
        if "labels" in spec and len(spec["labels"]) != n:
            err(where, "visual.labels length differs from options")
    for lib in q.get("library", []):
        if lib not in ctx["library"]:
            err(where, f"unknown library id {lib}")
    for r in q["refs"]:
        if not r.startswith(ctx["docs"] + ("https://aws.amazon.com/",) * (ctx["docs"] == DOCS["aws"])):
            warn(where, f"ref is not an official URL: {r}")
    if q.get("case") and q["case"] not in ctx["cases"]:
        err(where, f"unknown case study {q['case']}")
    correct_text = " ".join(q["options"][i] for i in ans if 0 <= i < n)
    for name, pat in ctx["oos"]:
        if pat.search(correct_text):
            err(where, f"out-of-scope service in correct answer: {name}")
        elif pat.search(q["question"] + " ".join(q["options"])):
            warn(where, f"out-of-scope service mentioned: {name}")
    for kw in REMOVED_KEYWORDS:
        if kw.lower() in correct_text.lower():
            warn(where, f"removed topic in correct answer: {kw}")


CODE_KINDS = {"sdk", "boto3", "azsdk", "cli", "iac", "config", "query", "app", "ml"}
CODE_LANGS = {"python", "bash", "powershell", "json", "yaml", "sql", "kql", "bicep", "javascript", "typescript", "dockerfile", "text"}


class TemplateLoader(yaml.SafeLoader):
    """YAML loader that accepts CloudFormation short forms such as !Ref and !Sub."""


TemplateLoader.add_multi_constructor("!", lambda loader, suffix, node: None)


def check_code_drill(d, ctx):
    """A code drill: one ____ in the code, 4 options with notes, and the filled-in code parses."""
    where = d.get("id", "?")
    for field in ["id", "skill", "kind", "lang", "component", "title", "code", "type", "options", "answer", "optionNotes", "explanation", "refs", "verify"]:
        if field not in d:
            return err(where, f"missing {field}")
    if d["skill"] not in ctx["skills"]:
        err(where, f"unknown skill {d['skill']}")
    filled = d["code"].replace("____", d["options"][d["answer"][0]])
    for name in d.get("names", []):
        if name not in filled:
            err(where, f"name not in the code: {name}")
    if d["kind"] not in CODE_KINDS or d["lang"] not in CODE_LANGS:
        err(where, f"kind or lang invalid: {d['kind']}/{d['lang']}")
    if d["code"].count("____") != 1:
        return err(where, "code needs exactly one ____")
    opts, ans = d["options"], d["answer"]
    if d["type"] != "single" or len(opts) != 4 or len(ans) != 1 or not 0 <= ans[0] < 4:
        return err(where, "needs type single, 4 options and 1 answer")
    if len(set(o.strip() for o in opts)) != 4:
        err(where, "duplicate options")
    notes = d["optionNotes"]
    if len(notes) != 4 or any(not n.startswith("Correct:" if i == ans[0] else "Wrong:") for i, n in enumerate(notes)):
        err(where, "optionNotes need 4 notes, Correct: for the answer and Wrong: for the others")
    if not d["refs"]:
        err(where, "no refs")
    for lib in d.get("library", []):
        if lib not in ctx["library"]:
            err(where, f"unknown library id {lib}")
    filled = d["code"].replace("____", opts[ans[0]])
    try:
        if d["lang"] == "python":
            ast.parse(filled)
        elif d["lang"] == "json":
            json.loads(filled)
        elif d["lang"] == "yaml":
            yaml.load(filled, Loader=TemplateLoader)
    except (SyntaxError, ValueError, yaml.YAMLError) as e:
        err(where, f"{d['lang']} does not parse with the answer filled in: {e}")


def check_exercise(where, ex):
    t = ex.get("type")
    if t not in EXERCISE_TYPES:
        return err(where, f"unknown exercise type {t!r}")
    for field in ["prompt", "explanation"]:
        if not ex.get(field):
            err(where, f"exercise missing {field}")
    if t == "sort":
        if any(i["bucket"] not in ex["buckets"] for i in ex["items"]):
            err(where, "sort item bucket not in buckets")
    elif t == "blanks":
        if len(re.findall(r"\{\{\d+\}\}", ex["text"])) != len(ex["blanks"]):
            err(where, "blank placeholders differ from blanks")
        if any(b["answer"] not in b["options"] for b in ex["blanks"]):
            err(where, "blank answer not in its options")
    elif t in {"trace", "order"}:
        if len(ex["nodes" if t == "trace" else "steps"]) < 3:
            err(where, f"{t} needs 3+ items")
    elif t == "build":
        if any(s["answer"] not in ex["pool"] for s in ex["slots"]):
            err(where, "build slot answer missing from pool")
    elif t == "flaw":
        if not 0 <= ex["flawIndex"] < len(ex["steps"]):
            err(where, "flawIndex out of range")
    elif t == "complete":
        if ex["nodes"].count("?") != 1 or ex["answer"] not in ex["options"]:
            err(where, "complete needs one '?' node and an answer in options")
    elif t == "pick":
        if not ex["answer"] or any(not 0 <= i < len(ex["options"]) for i in ex["answer"]):
            err(where, "pick answer indices invalid")


def code_names():
    """Widget names registered in js/widgets/*.js and sprite names defined in js/sprites.js."""
    js = ROOT.parent / "js"
    widgets = {m for p in (js / "widgets").glob("*.js") for m in re.findall(r"App\.widgets\['([\w-]+)'\]", p.read_text(encoding="utf-8"))}
    block = re.search(r"App\.sprites = \{(.*?)\n\};", (js / "sprites.js").read_text(encoding="utf-8"), re.S).group(1)
    return widgets, set(re.findall(r"^  (\w+): \[", block, re.M))


def check_explainer_blocks(e, where, ctx):
    """Workflow nodes jump to real sections, services are library entries with a role, metrics are complete."""
    sections = len(e.get("sections", []))
    for n in e.get("workflow", {}).get("nodes", []):
        if not n.get("id") or not n.get("label"):
            err(f"{where} workflow", f"node needs an id and a label: {n}")
        if n.get("section") not in range(1, sections + 1):
            err(f"{where} workflow {n.get('id')}", f"section {n.get('section')} is not 1-{sections}")
    for s in e.get("services", []):
        if s.get("id") not in ctx["library"]:
            err(f"{where} services", f"unknown library id {s.get('id')}")
        if not s.get("role"):
            err(f"{where} services {s.get('id')}", "missing role")
    for m in e.get("metrics", []):
        for field in ["name", "measures", "where", "watch"]:
            if not m.get(field):
                err(f"{where} metric {m.get('name')}", f"missing {field}")


def check_stub(s, ctx):
    """A planned explainer: title, known skills, and a domain one of its skills belongs to."""
    where = f"planned {s.get('id')}"
    if not s.get("title") or not s.get("skills"):
        err(where, "needs a title and skills")
    for sk in s.get("skills", []):
        if sk not in ctx["skills"]:
            err(where, f"unknown skill {sk}")
    if s.get("domain") not in {ctx["skills"][sk]["domain"] for sk in s.get("skills", []) if sk in ctx["skills"]}:
        err(where, f"domain {s.get('domain')} matches none of its skills")


def check_links(e, ids):
    """Concept map edges point at a known explainer or placeholder, with a known kind."""
    for link in e.get("links", []):
        if link.get("to") not in ids or link.get("to") == e["id"]:
            err(f"explainer {e['id']} links", f"unknown target {link.get('to')}")
        if link.get("kind") not in {"needs", "vs", "next"}:
            err(f"explainer {e['id']} links", f"kind {link.get('kind')} is not needs, vs or next")


def check_explainer(e, ctx, widgets, sprites):
    where = f"explainer {e['id']}"
    for field in ["domain", "skills", "title", "subtitle", "minutes", "sprite", "intro", "sections", "examLens", "library", "refs",
                  "workflow", "services", "metrics"]:
        if not e.get(field):
            err(where, f"missing {field}")
    check_explainer_blocks(e, where, ctx)
    for s in e["skills"]:
        if s not in ctx["skills"]:
            err(where, f"unknown skill {s}")
    if e["domain"] not in {ctx["skills"][s]["domain"] for s in e["skills"] if s in ctx["skills"]}:
        err(where, f"domain {e['domain']} matches none of its skills")
    if e["sprite"] not in sprites:
        err(where, f"unknown sprite {e['sprite']}")
    for i, sec in enumerate(e["sections"]):
        if sec.get("widget") not in widgets:
            err(f"{where} section {i + 1}", f"unknown widget {sec.get('widget')}")
        if not sec.get("heading") or not sec.get("steps"):
            err(f"{where} section {i + 1}", "needs a heading and steps")
        for j, step in enumerate(sec.get("steps", [])):
            for field in ["title", "text", "state"]:
                if not step.get(field):
                    err(f"{where} section {i + 1} step {j + 1}", f"missing {field}")
    for lid in e["library"]:
        if lid not in ctx["library"]:
            err(where, f"unknown library id {lid}")
    for u in e["refs"]:
        if not u.startswith(ctx["docs"]):
            err(where, f"ref is not an official docs link: {u}")


SCENE_KINDS = ["scenario", "what", "how", "action", "features", "when", "recap"]
SHAPES = {"users", "cube", "slab", "cylinder", "disc", "shield", "stack", "globe"}
TONES = {"d1", "d2", "d3", "d4", "accent", "bad", "muted"}
FLOW_KINDS = {"request", "response", "private", "retrieval", "ingest", "logs", "alert"}


def product_icons():
    """Icon ids registered in js/<cloud>-icons.js; each needs a file in assets/<cloud>-icons and an id of its own."""
    ids = Counter()
    for f in sorted((ROOT.parent / "js").glob("*-icons.js")):
        own = re.findall(r"^  '([a-z0-9-]+)': {", f.read_text(encoding="utf-8"), re.M)
        files = {p.stem for p in (ROOT.parent / "assets" / f.stem).glob("*.svg")}
        for i in set(own) ^ files:
            err(f.stem, f"{i} needs both a line in {f.name} and a file in assets/{f.stem}")
        ids.update(own)
    for i in [i for i, n in ids.items() if n > 1]:
        err("icons", f"{i} is used twice")
    return set(ids)


def check_project_meta(p, ctx, where):
    """Track, exam skills and a domain that one of the skills belongs to (projects and stubs)."""
    if p.get("track") not in ctx["tracks"] or not p.get("tag", "").startswith(f"{p.get('track')} "):
        err(where, f"track {p.get('track')} must be one of {sorted(ctx['tracks'])} and match the tag {p.get('tag')}")
    for sk in p.get("skills", []):
        if sk not in ctx["skills"]:
            err(where, f"unknown skill {sk}")
    if p.get("domain") not in {ctx["skills"][sk]["domain"] for sk in p.get("skills", []) if sk in ctx["skills"]}:
        err(where, f"domain {p.get('domain')} matches none of its skills")


def check_project_stub(s, ctx):
    """A planned project: title, track, skills and known icons."""
    where = f"planned project {s.get('id')}"
    if not s.get("title") or not s.get("skills") or not s.get("icons"):
        err(where, "needs a title, skills and icons")
    check_project_meta(s, ctx, where)
    for i in s.get("icons", []):
        if i not in ctx["icons"]:
            err(where, f"unknown icon {i}")


def check_project(p, ctx, explainers):
    """A project: 7 scenes in order, known shapes and tones, and every referenced id exists."""
    where = f"project {p.get('id')}"
    required = ["tag", "track", "domain", "skills", "title", "subtitle", "level", "minutes", "chips", "zones", "nodes", "flows", "scenes", "cheat", "refs"]
    for field in required + (["links"] if explainers else []):
        if not p.get(field):
            err(where, f"missing {field}")
    check_project_meta(p, ctx, where)
    nodes = {n["id"]: n for n in p.get("nodes", [])}
    flows = {f["id"]: f for f in p.get("flows", [])}
    for n in nodes.values():
        if n.get("shape") not in SHAPES or n.get("tone") not in TONES or len(n.get("at", [])) != 2:
            err(f"{where} node {n['id']}", "needs a known shape, a known tone and at:[gx, gy]")
        if n.get("service") and n["service"] not in ctx["library"]:
            err(f"{where} node {n['id']}", f"unknown library id {n['service']}")
        if n.get("icon") and n["icon"] not in ctx["icons"]:
            err(f"{where} node {n['id']}", f"unknown icon {n['icon']}")
        if not n.get("service") and not n.get("info"):
            err(f"{where} node {n['id']}", "needs a library service or an info note")
    for z in p.get("zones", []):
        if z.get("tone") not in TONES or len(z.get("from", [])) != 2 or len(z.get("to", [])) != 2:
            err(f"{where} zone {z.get('id')}", "needs a known tone, from and to")
    for f in flows.values():
        if f.get("kind") not in FLOW_KINDS:
            err(f"{where} flow {f['id']}", f"unknown kind {f.get('kind')}")
        for nid in f.get("path", []):
            if nid not in nodes:
                err(f"{where} flow {f['id']}", f"unknown node {nid}")
    if [s.get("kind") for s in p.get("scenes", [])] != SCENE_KINDS:
        err(where, f"scenes must be {', '.join(SCENE_KINDS)} in that order")
    for i, s in enumerate(p.get("scenes", [])):
        sw = f"{where} scene {i + 1}"
        if not s.get("title") or not s.get("caption"):
            err(sw, "needs a title and a caption")
        shown = nodes.keys() if s.get("show") == "all" else s.get("show", [])
        for nid in list(shown) + s.get("focus", []):
            if nid not in nodes:
                err(sw, f"unknown node {nid}")
        for fid in s.get("flows", []):
            if fid not in flows:
                err(sw, f"unknown flow {fid}")
            elif any(nid not in shown for nid in flows[fid]["path"]):
                err(sw, f"flow {fid} runs through a hidden node")
        if s.get("callout") and s["callout"].get("side", "right") not in {"right", "left", "top", "bottom"}:
            err(sw, f"callout side {s['callout'].get('side')} is not right, left, top or bottom")
        if s.get("callout") and s["callout"].get("node") not in shown:
            err(sw, f"callout node {s['callout'].get('node')} is not shown")
        for nid in s.get("notes", {}):
            if nid not in shown:
                err(sw, f"note for {nid}, which is not shown")
    for link in p.get("links", []):
        if link.get("to") not in explainers or link.get("kind") not in {"needs", "vs", "next"}:
            err(f"{where} links", f"bad link {link}")
    for u in p.get("refs", []):
        if not u.startswith(ctx["docs"]):
            err(where, f"ref is not an official docs link: {u}")


def check_case(c, questions):
    """A case study: titled sections with content, and 4 to 6 questions."""
    where = f"case study {c.get('id')}"
    for field in ["title", "summary", "sections"]:
        if not c.get(field):
            err(where, f"missing {field}")
    for s in c.get("sections", []):
        if not s.get("title") or not (s.get("text") or s.get("items")):
            err(where, "every section needs a title and text or items")
    n = sum(q.get("case") == c["id"] for q in questions)
    if not 4 <= n <= 6:
        err(where, f"{n} questions (4-6)")


def check_lab(lab, ctx):
    """A lab: every wrong setting belongs to a task, every task starts broken, and the solution is among the options."""
    where = f"lab {lab.get('id')}"
    for field in ["skill", "title", "minutes", "story", "evidence", "resources", "tasks", "real", "refs"]:
        if not lab.get(field):
            err(where, f"missing {field}")
    if lab.get("skill") not in ctx["skills"]:
        err(where, f"unknown skill {lab.get('skill')}")
    settings = {}
    for r in lab.get("resources", []):
        if r.get("icon") and r["icon"] not in ctx["icons"]:
            err(f"{where} {r['id']}", f"unknown icon {r['icon']}")
        for s in r["settings"]:
            key = f"{r['id']}.{s['id']}"
            if key in settings:
                err(where, f"setting {key} used twice")
            settings[key] = s
            n = len(s["options"])
            if n < 2 or len(set(s["options"])) != n or any(not 0 <= i < n for i in s["value"] + s["want"]):
                err(f"{where} {key}", "needs 2+ different options and valid value and want")
            if not s.get("multi") and (len(s["value"]) != 1 or len(s["want"]) != 1):
                err(f"{where} {key}", "needs exactly one current and one right option")
    wrong = {k for k, s in settings.items() if sorted(s["value"]) != sorted(s["want"])}
    fixed = set()
    for i, t in enumerate(lab.get("tasks", []), 1):
        for field in ["text", "fix", "ok", "bad", "hint", "why"]:
            if not t.get(field):
                err(f"{where} task {i}", f"missing {field}")
        for key in t.get("fix", []):
            if key not in settings:
                err(f"{where} task {i}", f"unknown setting {key}")
        if not wrong & set(t.get("fix", [])):
            err(f"{where} task {i}", "passes before anything is changed")
        fixed |= set(t.get("fix", []))
    for key in wrong - fixed:
        err(f"{where} {key}", "is wrong but belongs to no task")
    for field in ["cost", "steps", "verify", "cleanup"]:
        if not lab.get("real", {}).get(field):
            err(where, f"real is missing {field}")
    for u in lab.get("refs", []):
        if not u.startswith("https://docs.aws.amazon.com/"):
            err(where, f"ref is not an AWS docs link: {u}")


def report(questions, ctx, strict, targets):
    by_domain = Counter(ctx["skills"][q["skill"]]["domain"] for q in questions)
    by_skill = Counter(q["skill"] for q in questions if not q.get("case"))
    print(f"\nQuestions: {len(questions)}  (multi-response {sum(q['type'] == 'multi' for q in questions)})")
    for d in sorted({sk["domain"] for sk in ctx["skills"].values()}):
        print(f"  Domain {d}: {by_domain[d]:4d}" + (f" / {targets[d]}" if d in targets else ""))
    low = [s for s in ctx["skills"] if by_skill[s] < MIN_PER_SKILL]
    print(f"  Skills covered: {sum(1 for s in ctx['skills'] if by_skill[s])}/{len(ctx['skills'])}, below {MIN_PER_SKILL}: {len(low)}")
    if strict:
        for d, target in targets.items():
            if by_domain[d] < target:
                err(f"domain {d}", f"{by_domain[d]} questions, target {target}")
        for s in low:
            err(f"skill {s}", f"{by_skill[s]} questions, minimum {MIN_PER_SKILL}")
    singles = [q for q in questions if q["type"] == "single"]
    longest = sum(1 for q in singles if max(range(4), key=lambda i: len(q["options"][i])) == q["answer"][0])
    shortest = sum(1 for q in singles if min(range(4), key=lambda i: len(q["options"][i])) == q["answer"][0])
    if singles:
        share, short = longest / len(singles), shortest / len(singles)
        print(f"  Correct option is the longest in {share:.0%} and the shortest in {short:.0%} of single questions")
        if share > 0.40:
            warn("length bias", f"correct option is longest in {share:.0%} (aim for 40% or less)")
        if short > 0.40:
            warn("length bias", f"correct option is shortest in {short:.0%} (aim for 40% or less)")


def near_duplicates(questions):
    norm = lambda s: re.sub(r"\W+", " ", s.lower()).strip()
    seen = {}
    for q in questions:
        key = norm(q["question"])
        if key in seen:
            err(q["id"], f"duplicate stem of {seen[key]}")
        seen[key] = q["id"]
    per_skill = defaultdict(list)
    for q in questions:
        per_skill[q["skill"]].append(q)
    for qs in per_skill.values():
        for i, a in enumerate(qs):
            for b in qs[i + 1:]:
                if difflib.SequenceMatcher(None, norm(a["question"]), norm(b["question"])).ratio() > 0.85:
                    warn(a["id"], f"very similar to {b['id']}")


def cloud_levels():
    """Level names of every cloud in js/clouds.js, by cloud id."""
    text = (ROOT.parent / "js" / "clouds.js").read_text(encoding="utf-8")
    found = re.findall(r"id: '([a-z]+)'.*?levels: \[(.*?)\]", text, re.S)
    return {cloud: re.findall(r"'([^']+)'", levels) for cloud, levels in found}


def check_catalog(data, lists):
    """Catalog entries, role paths, and a content list for every ready credential."""
    clouds = cloud_levels()
    certs = [c for _, cs in data["addCertifications"] for c in cs]
    slugs = Counter((c.get("code") or c["id"]).lower().replace(" ", "-") for c in certs)
    for slug, n in slugs.items():
        if n > 1 or slug in clouds:
            err("certifications", f"address #/{slug} is used more than once")
    for c in certs:
        ready = c.get("status") == "ready"
        for field in ["id", "cloud", "name", "level", "summary", "type", "status", "code" if ready else "page"]:
            if field not in c:
                err(f"certification {c.get('id')}", f"missing {field}")
        if c.get("level") not in clouds.get(c.get("cloud"), []):
            err(f"certification {c.get('id')}", f"cloud {c.get('cloud')} has no level {c.get('level')}")
        if c.get("type") not in ("certification", "microcredential"):
            err(f"certification {c.get('id')}", "type must be certification or microcredential")
        if c.get("status") not in ("ready", "planned"):
            err(f"certification {c.get('id')}", "status must be ready or planned")
        if ready and c.get("id") not in lists:
            err(f"certification {c.get('id')}", "ready but has no content in content.db")
    cert_ids = {c["id"]: c.get("cloud") for c in certs}
    for cid in lists:
        if cid not in cert_ids:
            err("content.db", f"{cid} is not in the certifications table")
    for r in [r for _, rs in data["addRoles"] for r in rs]:
        for field in ["id", "cloud", "group", "name", "summary", "steps"]:
            if field not in r:
                err(f"role {r.get('id')}", f"missing {field}")
        for st in r.get("steps", []):
            for cid in st["items"]:
                if cid not in cert_ids or cert_ids[cid] != r.get("cloud"):
                    err(f"role {r.get('id')}", f"{cid} is no credential of {r.get('cloud')}")


def main():
    global CERT
    strict = "--strict" in sys.argv
    only = sys.argv[sys.argv.index("--cert") + 1] if "--cert" in sys.argv else None
    con = connect()
    lists = cert_ids(con)
    catalog = load_catalog(con)
    check_catalog(catalog, lists)
    clouds = {c["id"]: c["cloud"] for c in catalog["addCertifications"][0][1]}
    for cid in lists:
        if only and cid != only:
            continue
        CERT = f"[{cid}] "
        print(f"\n== {cid} ==")
        validate_cert(cid, load_cert(con, cid), strict, clouds[cid])
        CERT = ""
    for line in warnings + errors:
        print(line)
    print(f"\n{len(errors)} errors, {len(warnings)} warnings")
    sys.exit(1 if errors else 0)


def validate_cert(cid, data, strict, cloud):
    """All content checks for one certification's content."""
    guide = data["setGuide"][0][1]
    for field in MICRO_FIELDS if "lab" in guide else GUIDE_FIELDS:
        if field not in guide:
            err("guide", f"missing {field}")
    skills = {s["id"]: {**s, "domain": d["id"]} for d in guide["domains"] for t in d["tasks"] for s in t["skills"]}
    visuals = {v["id"]: v for _, vs in data["addVisuals"] for v in vs}
    library = {e["id"]: e for _, es in data["addLibrary"] for e in es}
    ctx = {"skills": skills, "visuals": visuals, "library": library, "oos": out_of_scope_patterns(guide), "icons": product_icons(), "tracks": guide.get("tracks", {}),
           "docs": DOCS[cloud], "cases": {c["id"] for _, cs in data["addCases"] for c in cs}}
    if "lab" not in guide and ("scale" in guide) == ("target" in guide):
        err("guide", "needs either scale (published by the provider) or target (our own practice target)")
    if "lab" not in guide and round(sum(d["weight"] for d in guide["domains"]), 3) != 100:
        err("guide", "domain weights do not add up to 100")
    for e in library.values():
        if e.get("icon") and e["icon"] not in ctx["icons"]:
            err(f"library {e['id']}", f"unknown icon {e['icon']}")

    for vid, v in visuals.items():
        check_visual(f"visual {vid}", v)
    for lid, e in library.items():
        for field in ["name", "category", "summary", "useWhen", "notWhen", "examTips", "related", "docs"]:
            if field not in e:
                err(f"library {lid}", f"missing {field}")
        for r in e.get("related", []):
            if r not in library:
                err(f"library {lid}", f"unknown related id {r}")
        if e.get("visual") and e["visual"] not in visuals:
            err(f"library {lid}", f"unknown visual {e['visual']}")

    questions, ids = [], Counter()
    for f, qs in data["addQuestions"]:
        for q in qs:
            ids[q.get("id")] += 1
            before = len(errors)
            check_question(q, ctx)
            if len(errors) == before:
                questions.append(q)
    for qid, c in ids.items():
        if c > 1:
            err(qid, f"id used {c} times")
    near_duplicates(questions)
    for c in [c for _, cs in data["addCases"] for c in cs]:
        check_case(c, questions)

    lesson_ids = Counter()
    for f, ls in data["addLessons"]:
        for lesson in ls:
            lesson_ids[lesson["id"]] += 1
            for s in lesson["skills"]:
                if s not in skills:
                    err(lesson["id"], f"unknown skill {s}")
            if lesson.get("visual") and lesson["visual"] not in visuals:
                err(lesson["id"], f"unknown visual {lesson['visual']}")
            for i, ex in enumerate(lesson["exercises"]):
                check_exercise(f"{lesson['id']}#{i + 1}", ex)
    for lid, c in lesson_ids.items():
        if c > 1:
            err(lid, f"lesson id used {c} times")

    widgets, sprites = code_names()
    explainer_ids = Counter()
    for f, es in data["addExplainers"]:
        for e in es:
            explainer_ids[e["id"]] += 1
            check_explainer(e, ctx, widgets, sprites)
    stubs = [s for _, ss in data["addExplainerStubs"] for s in ss]
    for s in stubs:
        explainer_ids[s["id"]] += 1
        check_stub(s, ctx)
    for eid, c in explainer_ids.items():
        if c > 1:
            err(eid, f"explainer id used {c} times (a written explainer must replace its placeholder)")
    for e in [e for _, es in data["addExplainers"] for e in es] + stubs:
        check_links(e, explainer_ids)
    projects = [p for _, ps in data["addProjects"] for p in ps]
    for p in projects:
        check_project(p, ctx, explainer_ids)
    project_stubs = [s for _, ss in data["addProjectStubs"] for s in ss]
    for s in project_stubs:
        check_project_stub(s, ctx)
    for key in ["id", "tag"]:
        for v, c in Counter(p[key] for p in projects + project_stubs).items():
            if c > 1:
                err(v, f"project {key} used {c} times (a built project must replace its stub)")
    labs = [x for _, xs in data["addLabs"] for x in xs]
    for lab in labs:
        check_lab(lab, ctx)
    if "lab" in guide:
        for sk in set(skills) - {x["skill"] for x in labs}:
            warn(f"skill {sk}", "has no lab")
    drills = [d for _, ds in data["addCodeDrills"] for d in ds]
    for d in drills:
        check_code_drill(d, ctx)
    for did, c in Counter(d["id"] for d in drills).items():
        if c > 1:
            err(did, f"code drill id used {c} times")
    built = {sk for p in projects for sk in p.get("skills", [])}
    planned = built | {sk for s in project_stubs for sk in s.get("skills", [])}
    missing = sorted(set(skills) - planned, key=lambda s: [int(x) for x in s.split(".")])

    report(questions, ctx, strict, TARGETS.get(cid, {}))
    if ctx["cases"]:
        print(f"Case studies: {len(ctx['cases'])} ({sum(bool(q.get('case')) for q in questions)} questions)")
    print(f"Visuals: {len(visuals)}  Library: {len(library)}  Lessons: {len(lesson_ids)} "
          f"(exercises {sum(len(l['exercises']) for _, ls in data['addLessons'] for l in ls)})  "
          f"Explainers: {len(explainer_ids) - len(stubs)} + {len(stubs)} planned (steps {sum(len(s['steps']) for _, es in data['addExplainers'] for e in es for s in e['sections'])})  "
          f"Projects: {len(projects)} + {len(project_stubs)} planned"
          + (f"  Labs: {len(labs)} (tasks {sum(len(x['tasks']) for x in labs)})" if labs else "")
          + (f"  Code drills: {len(drills)}" if drills else ""))
    print(f"Project skills: built {len(built)}/{len(skills)}, with planned {len(planned)}/{len(skills)}"
          + (f", not covered: {' '.join(missing)}" if missing else ""))


if __name__ == "__main__":
    main()
