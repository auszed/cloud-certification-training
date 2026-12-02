"""Write js/<cloud>-icons.js and assets/<cloud>-icons/ from icons.txt (official files, copied unchanged) and databricks-icons.txt (our own pixel art).

Usage: uv run --no-project icons.py <folder with the unpacked Azure set> <folder with the two unpacked Google Cloud sets>
"""
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]
COLORS = {"Compute": "#ED7100", "Containers": "#ED7100", "Networking": "#8C4FFF", "Analytics": "#8C4FFF", "Data engineering": "#ED7100",
          "Storage": "#7AA116", "Databases": "#C925D1", "Developer tools": "#C925D1", "Development": "#C925D1", "AI and machine learning": "#01A88D",
          "Integration": "#E7157B", "Management": "#E7157B", "Governance": "#DD344C", "Security and identity": "#DD344C",
          "Hybrid and multicloud": "#0078D4", "Collaboration": "#0078D4"}
SOURCES = {"azure": "Official Azure architecture icons (V25, November 2026), unchanged. Microsoft permits them in diagrams, training materials and documentation",
           "gcp": "Official Google Cloud product and category icons (2025 set), unchanged",
           "databricks": "Our own pixel icons for Databricks, drawn in tools/authoring/databricks-icons.txt"}


def lines(name):
    return [s for s in (HERE / name).read_text(encoding="utf-8").splitlines() if not s.startswith("# ")]


def official(prefix, files, pattern):
    """(id, source file, product, category) of every row with this id prefix."""
    by_key = {re.sub(pattern, "", f.stem): f for f in reversed(files)}
    rows = [[c.strip() for c in s.split("|")] for s in lines("icons.txt") if s.startswith(prefix)]
    missing = [r[1] for r in rows if r[1] not in by_key]
    assert not missing, f"not in the official set: {missing}"
    return [(i, by_key[key], name, cat) for i, key, name, cat in rows]


def pixel_svg(rows, color):
    """White 12 x 12 pixel drawing in the middle of a 16 x 16 tile."""
    runs = [(m.start(), y, len(m[0])) for y, row in enumerate(rows) for m in re.finditer("#+", row)]
    path = "".join(f"M{x + 2} {y + 2}h{n}v1h-{n}z" for x, y, n in runs)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" shape-rendering="crispEdges">'
            f'<rect width="16" height="16" fill="{color}"/><path fill="#fff" d="{path}"/></svg>\n')


def drawn():
    """(id, SVG text, product, category) of the Databricks drawings."""
    out = []
    for block in "\n".join(lines("databricks-icons.txt")).strip().split("\n\n"):
        head, *rows = block.split("\n")
        icon, name, cat = [c.strip() for c in head.split("|")]
        assert len(rows) == 12 and all(len(r) == 12 for r in rows), f"{icon} is not 12 x 12"
        out.append((icon, pixel_svg(rows, COLORS[cat]), name, cat))
    return out


def write(cloud, icons):
    folder = SITE / "assets" / f"{cloud}-icons"
    folder.mkdir(exist_ok=True)
    for old in folder.glob("*.svg"):
        old.unlink()
    for icon, source, _, _ in icons:
        target = folder / f"{icon}.svg"
        shutil.copyfile(source, target) if isinstance(source, Path) else target.write_text(source, encoding="utf-8", newline="\n")
    rows = "".join(f"  '{i}': {{ name: '{name}', category: '{cat}', color: '{COLORS[cat]}' }},\n" for i, _, name, cat in icons)
    js = f"/* {SOURCES[cloud]}. Written by tools/authoring/icons.py; files in assets/{cloud}-icons/. */\nApp.addProductIcons('{cloud}', {{\n{rows}}});\n"
    (SITE / "js" / f"{cloud}-icons.js").write_text(js, encoding="utf-8", newline="\n")
    print(cloud, len(icons), "icons,", sum(f.stat().st_size for f in folder.glob("*.svg")) // 1024, "KB")


def main():
    azure, gcp = [sorted(p for p in Path(a).rglob("*.svg") if "__MACOSX" not in p.parts) for a in sys.argv[1:3]]
    write("azure", official("az-", azure, r"^\d+-icon-service-"))
    write("gcp", official("gcp-", gcp, r"-512-color(-rgb)?$"))
    write("databricks", drawn())


main()
