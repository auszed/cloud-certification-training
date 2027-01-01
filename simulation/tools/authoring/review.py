"""Gate a batch before shipping: rebuild, re-check links, flag closed services, stale numbers and repeated customers.

Usage: uv run --no-project review.py <cert> <folder> <id>...
"""
import re
import subprocess
import sys
from pathlib import Path

import pj

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).parent
DASH = r"|[—–]"
BAD = {"aws": r"Kendra|Q Business|Agents Classic|Clarify|Model Monitor|SageMaker Debugger|Ground Truth|Role Manager|A2I|Augmented AI|CodeGuru|Cloud9|Copilot|"
                 r"App Runner|Proton|OpsWorks|CodeStar\b|CloudTrail Lake|Audit Manager|Incident Manager|Change Manager|Application Discovery|Migration Hub|"
                 r"Snowball|App Mesh|Data Pipeline|message data protection|X-Ray SDK|Performance Insights|QuickSight|Schema Conversion Tool|Lookout|QLDB|"
                 r"Kinesis Data Firehose|Kinesis Data Analytics|Studio Classic|\b15 minutes|900 seconds",
       "databricks": r"Delta Live Tables|\bDLT\b|APPLY CHANGES|Databricks Workflows|Asset Bundles?|Delta Sharing|Vector Search|Genie [Ss]paces?|Databricks Assistant|Lakehouse Monitoring|(?<!Unity )AI Gateway|Multi-Agent Supervisor|Databricks Repos|Data Intelligence Platform|[Ss]ingle user access|[Ss]hared access mode|SQL endpoint|Mosaic AI|DBFS mounts?|hive_metastore",
       "azure": r"Azure AD\b|Azure Active Directory|AD B2C|Cache for Redis|\(classic\)|Azure CDN|NSG flow log|Log Analytics agent|URL ping|SQL Data Sync|Synapse Link|"
                r"Basic (Load Balancer|SKU|public IP)|[Uu]nmanaged disk|Blueprints|Data Box Heavy|Unified Catalog|Data Map\b|(?<!formerly )Azure Migrate|Azure Security Center|Contoso|Fabrikam|Litware|Northwind|Adventure ?Works|Tailwind"}
AIB = re.compile(r"EC2|Lambda|VPC|CloudFront|\bRDS\b|\bS3\b|\bECS\b|\bEKS\b|CodePipeline|CloudFormation|\bKMS\b|IoT")

cert, folder, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
cloud = pj.cloud(cert)
files = [str(HERE / "work" / folder / f"{i}.pj") for i in ids]
missing = [f for f in files if not Path(f).exists()]
if missing:
    raise SystemExit(f"missing: {missing}")
for cmd in (["uv", "run", "--no-project", "--with", "playwright", "build.py", cert, *files, "--shot", "7"], ["uv", "run", "--no-project", "refs.py", *([cloud] if cloud != "aws" else []), *files]):
    r = subprocess.run(cmd, cwd=HERE, capture_output=True, text=True, encoding="utf-8")
    lines = [x for x in r.stdout.splitlines() if not x.endswith(" clean")]
    print(cmd[4 if "build.py" not in cmd else 5], "clean" if not r.returncode and not any("BROKEN" in x for x in lines) else "PROBLEMS", *lines[-40:], r.stderr[-1500:], sep="\n")
for f in files:
    text = Path(f).read_text(encoding="utf-8")
    for no, line in enumerate(text.splitlines(), 1):
        if line.startswith("r "):
            continue
        for m in re.finditer(BAD[cloud] + DASH, line):
            print(f"FLAG {Path(f).stem}:{no} ...{line[max(0, m.start() - 70):m.end() + 50]}...")
        if cert == "ai-business-strategist" and AIB.search(line):
            print(f"SCOPE {Path(f).stem}:{no} {line[:120]}")
for f in files:
    p = pj.parse(f, cert)
    print(f"{p['id']}: {p['subtitle'][:85]}")
