# Writing a project (.pj)

A project teaches one or more exam skills as a story about one fictional customer, told in 7 scenes on an isometric diagram.
Read two finished examples first: `examples/cost-aware-processing.pj` and `examples/pick-transform-service.pj`. For Azure also read `examples/gov-log-routing.pj`. For a Fundamentals exam read `examples/con-why-cloud.pj` first: it explains what things are and when to use them, with few blocks, short sentences and no configuration details.

All commands run in `simulation/tools/authoring/`. Sources go in `work/<folder>/` (git-ignored). `docs/` is a git-ignored cache of docs pages as .md; `refs.py` fills it. Pages of Microsoft Learn are saved as `az_<path with _>.md` and fetched with `refs.py azure <paths>`; the site limits requests, so look in `docs/` first and fetch few pages, in one call.

## Steps for a batch of about 4 projects
1. `uv run --no-project facts.py <cert> <id>...` prints each project's skills and the doc-checked facts of the question bank, with their docs pages.
2. Anything you state that isn't in those facts: check it. Grep `docs/`, or fetch pages with `uv run --no-project refs.py service/latest/dg/page.html` (saves them in `docs/`). Never write a number, limit, default or feature from memory. If you can't confirm it, leave it out.
3. Write `work/<folder>/<project-id>.pj` with the Write tool (not shell heredocs: apostrophes break them).
4. `uv run --no-project --with playwright build.py <cert> work/<folder>/a.pj work/<folder>/b.pj` compiles, picks callout sides and zone label positions, and checks every scene for overlaps. Fix until every project prints `clean`.
5. `uv run --no-project refs.py [azure] work/<folder>/a.pj ...` must report 0 broken.
6. `--shot 7` (or another scene number) on build.py saves `<id>.png`; look at one now and then, especially for a new layout.

## Format: one item per line
```
area   short topic name
title  optional; replaces the planned title
sub    the customer, what went wrong (concrete), what the team does. 45-65 words.
chips  service model | scaling | you pay for | you manage        (2-5 words each)
zone   id tone a2 a3 | LABEL                                      (dashed area from one grid cell to another, 1 or 2 of them; points x0,y0 x1,y1 work too)
n      id shape tone place [icon] | Label | sub label | info | here
f      id kind node node node ...                                 (arrows; every node must be in at least one flow)
s      Title | shown nodes or all | focused nodes | flows or all  (exactly 7, in order)
t      the caption of the scene above (one line; 45-75 words)
co     node | Title | line; line; line; line                      (callout: scenes 1 and 4; lines 2-4 words)
cards  Title: text.; Title: text.; ...                            (4 cards: scenes 2, 5 and 6; text 2-4 words; no ":" or ";" inside)
notes  node: text.; node: text.                                   (scene 3, for the focused nodes)
k      question or need | answer                                  (cheat sheet, 6-8; together under 50 characters)
r      docs paths after https://docs.aws.amazon.com/ (Azure: after https://learn.microsoft.com/en-us/), separated by spaces (3-7)
```
Scenes in order: 1 scenario (the problem, before), 2 what (the idea, explained), 3 how (what the team builds), 4 action (one concrete event or run, with times and numbers), 5 features (settings, limits and options the exam asks), 6 when (choose this or its alternatives), 7 recap (show all, no focus, flows all).
Scene 1 usually shows only the old part; a flow is allowed only when all its nodes are shown. A focus list that is empty leaves everything bright.

- shape: users cube slab cylinder disc shield stack globe. tone: d1 d2 d3 d4 accent bad muted. flow kind: request response private retrieval ingest logs alert (alert = red: failures, alarms).
- icon: an id from `simulation/assets/<cloud>-icons/` of the credential's cloud (file name without .svg). People, partners and on-premises things have no icon. If a service has no icon, use its parent's or none.
- info: what the service or block is, true in general, from the docs. here: what it does for this customer.
- 7 to 11 nodes, usually 8 or 9.

## Layout
Named places: rows a (middle), b (upper right), c (lower left) with columns 1-5, for example `a1` or `b3`. Or coordinates `gx,gy`: screen x grows with gx-gy, screen y with gx+gy. Keep nodes about 4 units apart. The cheat sheet covers the bottom-left corner of scene 7, so leave c1, c2 and usually c3 empty.
Proven: main flow a1-a5 with a zone `1.0,-6.0 13.4,-2.4` around b2 b3 b4, plus an optional c4 or c5. A zone `1.0,-1.7 8.9,1.8` fits around a2 a3, `5.3,-1.7 13.3,1.8` around a3 a4.
Vary it from project to project: main line of 3 or 4 blocks, two zones (accounts, Regions, VPC and on premises), branches, a side block at c4 or c5, flows that go through the b row. Labels under about 22 characters.

## Content rules
- Original text only. Plain, concrete English in short sentences, for a learner reading it once. Explain a term when it first appears. No marketing words, no em dashes, no emojis.
- Every project has its own customer: a different industry, size and failure from the others in the batch, and never a real company. Its numbers must be plausible and agree across scenes.
- Teach every skill listed for the project, and the decisions the exam asks: which option, why, and why not the near alternative.
- No service that is closed to new customers, retired or out of scope as part of the solution: read `simulation/docs/sources/<cert>.md`. `review.py` flags the names. Never use on AWS: Kendra, Q Business, Bedrock Agents Classic, SageMaker Clarify / Model Monitor / Debugger / Ground Truth / Role Manager, A2I, CodeGuru, Cloud9, Copilot CLI, App Runner, Proton, OpsWorks, CodeStar, CloudTrail Lake, Audit Manager, Incident Manager, Change Manager, Application Discovery Service, Migration Hub, Snowball, App Mesh, Data Pipeline, SNS message data protection, X-Ray SDK (use OpenTelemetry), Performance Insights (now CloudWatch Database Insights), QuickSight (now Amazon Quick), AWS SCT when DMS Schema Conversion fits.
- Never use on Azure as part of a solution: Azure AD (now Microsoft Entra ID), Azure AD B2C (now Microsoft Entra External ID), Azure Cache for Redis (now Azure Managed Redis), Front Door (classic), Azure CDN (use Front Door), NSG flow logs (use virtual network flow logs), Log Analytics agent, URL ping tests, Chaos Studio Experiments, SQL Data Sync, Synapse Link for Cosmos DB, basic SKUs of load balancers, public IP addresses and VPN gateways, unmanaged disks, Azure Blueprints, Application Gateway v1, Data Box Heavy, the Functions Consumption plan (use Flex Consumption), complete mode deployments, Purview Unified Catalog or Data Map. Write "Azure Catalyst (formerly Azure Migrate)" the first time in a project, then Azure Catalyst.
- Current names on Databricks (official list: `resources/product-name-changes` in its docs). The exam guides still use some old names, so write the old one once, as "AI Search (formerly Vector Search)", and then the current one: Lakeflow pipelines (not Delta Live Tables or DLT), `AUTO CDC` (not `APPLY CHANGES`), Lakeflow Jobs (not Workflows), Declarative Automation Bundles (not Databricks Asset Bundles), OpenSharing (not Delta Sharing), AI Search (not Vector Search), Genie Agents (not Genie Spaces), Genie Code (not Databricks Assistant), data profiling (not Lakehouse Monitoring), Unity Gateway (not AI Gateway), Supervisor Agent (not Multi-Agent Supervisor), disk cache (not Delta cache), standard and dedicated access mode (not shared and single user), Git folders (not Repos), Data + AI Platform (not Data Intelligence Platform). Never use as part of a solution: the workspace feature store, the workspace model registry, DBFS mounts, legacy dashboards, Hive metastore tables.
- Known changes on AWS: Lambda's maximum timeout is 30 minutes (1,800 s), not 15. S3 now documents 11,000 GET/HEAD per second per prefix. Amazon Data Firehose, Amazon Managed Service for Apache Flink, Security Hub CSPM and Amazon Quick are the current names.
- Don't touch content.db, git, the dev server or port 8000, or any file outside your folder. `facts.py` and `build.py` only read the database.
