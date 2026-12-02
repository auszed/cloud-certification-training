"""Import built sources, validate the credential and commit content.db.

Usage: uv run --no-project ship.py <cert> <CODE> <file.pj | file.lab | file.bank>...   (run build.py, labs.py or bank.py, and refs.py on the sources first)
"""
import subprocess
import sys
from pathlib import Path

import pj

REPO = Path(__file__).resolve().parents[3]
SIM = REPO / "simulation"
cert, code, files = sys.argv[1], sys.argv[2], [Path(f).resolve() for f in sys.argv[3:]]


def run(*cmd, cwd=SIM):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise SystemExit(f"{cmd[0]} failed\n{r.stdout[-3000:]}\n{r.stderr[-2000:]}")
    return r.stdout


PARTS = {".lab": ["vis", "q", "lab"], ".bank": ["lib", "vis", "case", "q"], ".pj": [""]}
for f in files:
    for part in PARTS[f.suffix]:
        js = f.with_suffix(f".{part}.js" if part else ".js")
        if js.exists():  # service pages are shared by all credentials of the cloud
            run(str(SIM / "server/target/alt/release/sim.exe"), "import", "--cert", pj.cloud(cert) if part == "lib" else cert, str(js))
lines = run("uv", "run", "tools/validate.py", "--cert", cert).strip().splitlines()
print(*lines[2:8], *lines[-2:], sep="\n")
problems = [x for x in lines if x.startswith(("WARN", "ERROR")) and not x.endswith("has no lab")]
if problems:
    raise SystemExit("not committed\n" + "\n".join(problems))
names = [f.stem for f in files]
kind = {".lab": "labs and questions", ".bank": "questions", ".pj": "projects"}[files[0].suffix]
run("git", "add", "simulation/data/content.db", cwd=REPO)
run("git", "commit", "-m", f"{code} {kind}: {names[0]} to {names[-1]} ({len(names)})\n\n{', '.join(names)}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", cwd=REPO)
print(run("git", "log", "--oneline", "-1", cwd=REPO))
