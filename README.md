# Certification Simulation

An offline study and exam simulator for cloud certifications. It runs locally: a small Rust server serves the site and its content from SQLite.

You choose a cloud first, then a role or a certification. Each cloud has its own colors.

| Cloud | Ready | Planned |
|---|---|---|
| AWS | 12 certifications, 10 microcredentials | |
| Azure | 2 certifications | 24 certifications |
| Google Cloud | | 15 certifications |
| Databricks | | 8 certifications |

## AWS content

| Certification | Questions | Projects |
|---|---|---|
| Machine Learning Engineer - Associate (MLA-C02) | 491 | 51 |
| Cloud Practitioner (CLF-C02) | 352 | 26 |
| AI Practitioner (AIF-C01) | 276 | 24 |
| Developer - Associate (DVA-C03) | 288 | 35 |
| Solutions Architect - Associate (SAA-C03) | 386 | 44 |
| CloudOps Engineer - Associate (SOA-C03) | 242 | 34 |
| Data Engineer - Associate (DEA-C01) | 480 | 58 |
| AI Business Strategist (AIB-C01) | 232 | 34 |
| Solutions Architect - Professional (SAP-C03) | 460 | 74 |
| DevOps Engineer - Professional (DOP-C02) | 324 | 56 |
| Generative AI Developer - Professional (AIP-C01) | 392 | 70 |
| Security - Specialty (SCS-C03) | 281 | 50 |

The AWS microcredentials are hands-on labs without multiple-choice questions, so here they have labs: broken systems to repair in the browser, with written steps for your own AWS account. Each also has 4 questions per objective.

| Microcredential | Labs | Projects |
|---|---|---|
| Serverless | 7 | 7 |
| Application Networking | 7 | 7 |
| Incident Response | 6 | 6 |
| Agentic AI | 6 | 6 |
| Securing Agent Identities | 6 | 6 |
| Databases for Agentic AI | 7 | 7 |
| Data Streaming | 7 | 7 |
| Data Lakehouse | 7 | 7 |
| Data Visualization | 7 | 7 |
| MLOps | 7 | 7 |

## Azure content

| Certification | Questions | Projects |
|---|---|---|
| Azure Fundamentals (AZ-900) | 277 | 32 |
| Azure Solutions Architect Expert (AZ-305) | 270, with 5 case studies | 43 |

## Pages

- **Overview**: the exam in short, with a 2-minute video
- **Today**: a daily plan built from your exam date
- **Practice**: questions by domain and skill, with explanations
- **Exam**: timed mock exams with review
- **Labs** (microcredentials): repair tasks with checks, hints and a timed run
- **Projects**: guided architecture scenarios in seven animated scenes, each ending with a short check
- **Progress** and **Reference**
- **Architecture Builder** (on the cloud menu): drop products of any cloud on a board and connect the ones that work together

All content is original. Facts come from the official documentation, and every project links its sources. Product icons belong to their owners; the Databricks icons are our own drawings.

## Run

You need Rust with the MSVC toolchain. From `simulation/`:

```
cargo run --release --manifest-path server/Cargo.toml -- serve
```

Then open http://localhost:8000 and pick a cloud and a certification. Each one has its own address, for example http://localhost:8000/#/mla-c02/overview. The server listens on 127.0.0.1 only. Stop it with Ctrl+C.

## Data

- `simulation/data/content.db`: all questions, guides, visuals and projects. It is committed to git.
- `simulation/data/progress.db`: your answers and settings. It is never committed. A copy is also kept in the browser.

## Add content

Content is written as JS files such as `addQuestions([...]);` or `addProjects([...]);` (formats in `simulation/docs/`). Load them with `import`; a matching id is updated in place.

```
cargo run --release --manifest-path server/Cargo.toml -- import --cert <id> <file.js>...
cargo run --release --manifest-path server/Cargo.toml -- stats
```

While the server is running, Windows locks `server/target/release/sim.exe`. To import at the same time, build a second copy with `--target-dir server/target/alt`.

## Checks

From `simulation/`:

```
uv run tools/validate.py
uv run tools/check_refs.py
cargo test --release --manifest-path server/Cargo.toml
```

## Docs

- `simulation/docs/certifications.md`: clouds, and adding a certification or microcredential
- `simulation/docs/projects.md`: project format and rules
- `simulation/docs/explainers.md`: explainer format
- `simulation/tools/authoring/`: writing guides for projects (`GUIDE.md`), labs (`LABS.md`) and questions (`BANK.md`), with their tools
