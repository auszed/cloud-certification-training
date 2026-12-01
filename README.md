# Certification Simulation

An offline study and exam simulator for AWS certifications. It runs locally: a small Rust server serves the site and its content from SQLite.

| Certification | Questions | Projects |
|---|---|---|
| Machine Learning Engineer - Associate (MLA-C02) | 491 | 51 |
| Cloud Practitioner (CLF-C02) | 352 | 26 |
| AI Practitioner (AIF-C01) | 276 | 24 |
| Developer - Associate (DVA-C03) | 288 | 35 planned |
| Solutions Architect - Associate (SAA-C03) | 386 | 44 planned |
| CloudOps Engineer - Associate (SOA-C03) | 242 | 34 planned |
| Data Engineer - Associate (DEA-C01) | 480 | 58 planned |
| AI Business Strategist (AIB-C01) | 232 | 34 planned |
| Solutions Architect - Professional (SAP-C03) | 460 | 74 planned |
| DevOps Engineer - Professional (DOP-C02) | 324 | 56 planned |
| Generative AI Developer - Professional (AIP-C01) | 392 | 70 planned |
| Security - Specialty (SCS-C03) | 281 | 50 planned |

Pages:
- **Overview**: the exam in short, with a 2-minute video
- **Today**: a daily plan built from your exam date
- **Practice**: questions by domain and skill, with explanations
- **Exam**: timed mock exams with review
- **Projects**: guided architecture scenarios in seven animated scenes, each ending with a short check
- **Progress** and **Reference**

All content is original. Facts come from the AWS documentation, and every project links its sources.

## Run

You need Rust with the MSVC toolchain. From `simulation/`:

```
cargo run --release --manifest-path server/Cargo.toml -- serve
```

Then open http://localhost:8000 and pick a certification. Each one has its own address, for example http://localhost:8000/#/mla-c02/overview. The server listens on 127.0.0.1 only. Stop it with Ctrl+C.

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

- `simulation/docs/certifications.md`: adding a certification
- `simulation/docs/projects.md`: project format and rules
- `simulation/docs/explainers.md`: explainer format
