"""Import built sources, validate the credential and commit content.db.

Usage: uv run --no-project ship.py <cert> <CODE> <file.pj | file.lab>...   (run build.py, labs.py and refs.py on the sources first)
"""
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
SIM = REPO / "simulation"
cert, code, files = sys.argv[1], sys.argv[2], [Path(f).resolve() for f in sys.argv[3:]]


def run(*cmd, cwd=SIM):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit(f"{cmd[0]} failed\n{r.stdout[-3000:]}\n{r.stderr[-2000:]}")
    return r.stdout


for f in files:
    for js in [f.with_suffix(f".{x}.js") for x in ("vis", "q", "lab")] if f.suffix == ".lab" else [f.with_suffix(".js")]:
        run(str(SIM / "server/target/alt/release/sim.exe"), "import", "--cert", cert, str(js))
lines = run("uv", "run", "tools/validate.py", "--cert", cert).strip().splitlines()
print(*lines[2:8], *lines[-2:], sep="\n")
problems = [x for x in lines if x.startswith(("WARN", "ERROR")) and not x.endswith("has no lab")]
if problems:
    raise SystemExit("not committed\n" + "\n".join(problems))
names = [f.stem for f in files]
kind = "labs and questions" if files[0].suffix == ".lab" else "projects"
run("git", "add", "simulation/data/content.db", cwd=REPO)
run("git", "commit", "-m", f"{code} {kind}: {names[0]} to {names[-1]} ({len(names)})\n\n{', '.join(names)}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", cwd=REPO)
print(run("git", "log", "--oneline", "-1", cwd=REPO))
