"""Move a project's callouts that the layout check rejects to another node of their scene."""
import re

import pj


def rejected(page, js, path, cert):
    """Scene numbers whose callout the layout check rejects."""
    return {int(p[0]) for p in page.evaluate(js, pj.parse(path, cert))["problems"] if re.match(r"\d: callout", p)}


def candidates(lines, start):
    """Nodes that a callout of this scene may hang on: focused ones first, then the other visible ones."""
    shown, focus = [part.split() for part in lines[start][2:].split(" | ")[1:3]]
    nodes = [line.split()[1] for line in lines if line.startswith("n ")]
    return focus, [n for n in (nodes if shown == ["all"] else shown) if n not in focus]


def move(page, js, path, cert):
    """Rewrite the .pj file; return one line for each callout that was moved."""
    moved = []
    for scene in sorted(rejected(page, js, path, cert)):
        original = path.read_text(encoding="utf-8")
        lines = original.split("\n")
        start = [i for i, line in enumerate(lines) if line.startswith("s ")][scene - 1]
        at = next(i for i in range(start, len(lines)) if lines[i].startswith("co "))
        text = lines[at].split(" | ", 1)[1]
        focus, others = candidates(lines, start)
        for node in focus + others:
            trial = lines[:]
            trial[at] = f"co {node} | {text}"
            if node in others:
                parts = lines[start].split(" | ")
                parts[2] += " " + node
                trial[start] = " | ".join(parts)
            path.write_text("\n".join(trial), encoding="utf-8", newline="\n")
            if scene not in rejected(page, js, path, cert):
                moved.append(f"scene {scene}: callout moved to {node}")
                break
        else:
            path.write_text(original, encoding="utf-8", newline="\n")
    return moved
