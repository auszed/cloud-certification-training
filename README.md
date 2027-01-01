<p align="center"><img src=".github/banner.svg" alt="Certification Simulation" width="100%"></p>

# Certification Simulation

A study and exam simulator for cloud certifications. It works offline, in the browser or as a desktop app. All content is original.

**Try it online:** https://auszed.github.io/cloud-certification-training/. Nothing to install, and progress is saved in your browser. Page views there are counted anonymously with GoatCounter, without cookies.

## How it works

### For a learner

1. **Pick a cloud, then a certification** (or a job role, which shows the credentials to earn in up to 5 steps). Each cloud has its own colors, and each certification has its own address, for example `#/mla-c02/overview`.
2. **Learn what the exam is**: the Overview has the exam in short and a 2-minute video.
3. **Set your exam date**: Today builds a daily plan of projects, new questions and reviews of the ones you missed.
4. **Study the way you like**:
   - **Practice**: questions by domain and skill, each with an explanation
   - **Code**: fill the blank in real cloud code (SDKs, CLI, policies, templates, config, queries), with what each part does
   - **Projects**: guided architecture scenarios in seven animated scenes, each ending with a short check
   - **Labs** (microcredentials): repair a broken system in the browser, with checks, hints and a timed run
5. **Take a timed mock exam**, then review every answer.
6. **Watch your progress**: pass probability, score by domain, the score trend, weak areas and tips.

The **Architecture Builder** on the cloud menu is a sandbox: drop products from any cloud on a board and connect the ones that work together.

### Under the hood

```mermaid
flowchart LR
  A["content files<br/>(addQuestions, addProjects...)"] -->|sim import| DB[("content.db<br/>SQLite")]
  DB -->|sim export| OFF["data/offline/*.js"]
  DB --> API["Rust server<br/>sim serve"]
  OFF --> B1["index.html from disk<br/>or GitHub Pages"]
  API --> B2["browser at localhost:8000<br/>Docker, desktop app"]
  B1 --> LS[("progress in<br/>the browser")]
  B2 --> PDB[("progress.db")]
```

- **One site, plain HTML, CSS and JavaScript** (`simulation/`). No framework and no build step.
- **One content database**: `content.db` holds every question, guide, visual, project, lab and code drill.
- **Two ways to load it**:
  - With the **Rust server** (axum + SQLite), the page reads content from the API and saves progress to `progress.db`. Docker and the desktop app use this.
  - **Without a server** (opened from disk, or on GitHub Pages), the page loads the same content from `data/offline/`, which `sim export` writes, and keeps progress in the browser.
- **Progress** is a set of keys, one save per certification. It is always in the browser, and with the server it is also copied to `progress.db`. You can export and import it as JSON.
- **GitHub Pages** is deployed by `.github/workflows/pages.yml` on every push to `simulation/`.

## What's inside

| Cloud | Ready | Planned |
|---|---|---|
| AWS | 12 certifications, 10 microcredentials | |
| Azure | 26 certifications | |
| Google Cloud | | 15 certifications |
| Databricks | 8 certifications | |

Code drills are ready for every credential in this table.

<details>
<summary><b>AWS certifications</b>: 4,204 questions, 556 projects</summary>

| Certification | Questions | Projects |
|---|---|---|
| Machine Learning Engineer - Associate (MLA-C02) | 589 | 51 |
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

</details>

<details>
<summary><b>AWS microcredentials</b>: 67 labs, 67 projects</summary>

AWS microcredentials are hands-on exams with no multiple-choice questions, so here they have labs: broken systems to repair in the browser, with written steps for your own AWS account. Each also has 4 questions per objective.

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

</details>

<details>
<summary><b>Azure certifications</b>: 7,645 questions, 844 projects</summary>

| Certification | Questions | Projects |
|---|---|---|
| AI Transformation Leader (AB-731) | 156 | 20 |
| Azure Fundamentals (AZ-900) | 277 | 32 |
| Azure AI Fundamentals (AI-901) | 145 | 17 |
| Azure Data Fundamentals (DP-900) | 150 | 22 |
| Security, Compliance, and Identity Fundamentals (SC-900) | 232 | 30 |
| Azure Administrator Associate (AZ-104) | 358, with 5 case studies | 50 |
| Azure Network Engineer Associate (AZ-700) | 574, with 5 case studies | 57 |
| Azure AI Cloud Developer Associate (AI-200) | 165, with 5 case studies | 17 |
| Azure AI Apps and Agents Developer Associate (AI-103) | 286, with 5 case studies | 32 |
| Machine Learning Operations Engineer Associate (AI-300) | 262, with 5 case studies | 26 |
| Azure Database Administrator Associate (DP-300) | 406, with 5 case studies | 37 |
| Azure Cosmos DB AI Developer Associate (DP-420) | 254, with 5 case studies | 26 |
| Fabric Analytics Engineer Associate (DP-600) | 194, with 5 case studies | 25 |
| Fabric Data Engineer Associate (DP-700) | 246, with 5 case studies | 27 |
| Azure Databricks Data Engineer Associate (DP-750) | 338, with 5 case studies | 31 |
| SQL AI Developer Associate (DP-800) | 322, with 5 case studies | 27 |
| Power BI Data Analyst Associate (PL-300) | 342, with 5 case studies | 32 |
| Security Operations Analyst Associate (SC-200) | 246, with 5 case studies | 31 |
| Identity and Access Administrator Associate (SC-300) | 422, with 5 case studies | 45 |
| Cloud and AI Security Engineer Associate (SC-500) | 378, with 5 case studies | 37 |
| Azure Solutions Architect Expert (AZ-305) | 270, with 5 case studies | 43 |
| Agentic DevOps Engineer Expert (AZ-401, beta) | 334, with 5 case studies | 35 |
| Multi-Agent AI Solutions Expert (AI-500) | 250, with 5 case studies | 28 |
| Cybersecurity Architect Expert (SC-100) | 354, with 5 case studies | 41 |
| Azure for SAP Workloads Specialty (AZ-120) | 342, with 5 case studies | 33 |
| Azure Virtual Desktop Specialty (AZ-140) | 342, with 5 case studies | 43 |

</details>

<details>
<summary><b>Databricks certifications</b>: 1,454 questions, 187 projects</summary>

| Certification | Questions | Projects |
|---|---|---|
| Databricks Certified Data Engineer Associate | 181 | 24 |
| Databricks Certified Data Engineer Professional | 185 | 30 |
| Databricks Certified Data Analyst Associate | 180 | 21 |
| Databricks Certified Associate Developer for Apache Spark | 181 | 19 |
| Databricks Certified Machine Learning Associate | 182 | 23 |
| Databricks Certified Machine Learning Professional | 180 | 22 |
| Databricks Certified Generative AI Engineer Associate | 185 | 25 |
| Databricks Certified Context Engineer Associate | 180 | 23 |

</details>

Facts come from the official documentation, and every project links its sources. Product icons belong to their owners; the Databricks icons are our own drawings.

## Run it

| Way | How | Needs | Progress saved in |
|---|---|---|---|
| Online | open the link above | a browser | the browser |
| From disk | double-click `simulation/index.html` | a browser | the browser |
| Local server, Windows | `simulation\start.cmd` | nothing (prebuilt `sim.exe`) | `data/progress.db` |
| Local server, Linux / macOS | `simulation/start.sh` | [Rust](https://rustup.rs) | `data/progress.db` |
| Docker | `docker compose up --build` | Docker | the `cert-sim_progress` volume |
| Desktop app | Tauri, see below | Rust + Tauri CLI | the app data folder |

"From disk" also works on computers where security software blocks programs.

With the local server, open http://localhost:8000. It listens on 127.0.0.1 only, and Ctrl+C stops it. Add `--port 8080` for another port. To build the server yourself, from `simulation/`:

```
cargo run --release --manifest-path server/Cargo.toml -- serve
```

With Docker, `docker compose down` stops it. Run `docker compose up --build` again after pulling changes.

### Desktop app (Tauri)

The app in `simulation/src-tauri/` starts the same server inside the app, on a free local port, and opens a window on it. Each platform has to be built on that platform. Install the CLI once: `cargo install tauri-cli --version "^2" --locked`. Then, from `simulation/src-tauri/`:

| Platform | Build | Status |
|---|---|---|
| Windows | `cargo tauri build` → `target/release/bundle/nsis/*-setup.exe` | Ready |
| Linux (Debian/Ubuntu) | install the libraries below, then `cargo tauri build --bundles deb,appimage` | Builds, not tested yet |
| macOS | `xcode-select --install`, then `cargo tauri build --bundles app,dmg` | Builds, not tested yet |
| Android, iOS | `cargo tauri android init` / `ios init` | Not set up yet |

Linux libraries:

```
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

While you work on the site, `cargo tauri dev` opens the app without installing it. The app keeps its own progress (on Windows, `%APPDATA%\com.certsim.desktop\progress.db`).

## Add content

Content is written as JS files such as `addQuestions([...]);` or `addProjects([...]);` (formats in `simulation/docs/`). `import` loads them; an item whose id already exists is updated in place. Then `data/offline/` is re-exported.

```
cargo run --release --manifest-path server/Cargo.toml -- import --cert <id> <file.js>...
cargo run --release --manifest-path server/Cargo.toml -- stats
```

- After editing `content.db` any other way, run `sim export` and commit `data/offline/`.
- After changing the Rust code, rebuild and copy `server/target/release/sim.exe` to `bin/windows/sim.exe`.
- While the server runs, Windows locks `sim.exe`. To import at the same time, build with `--target-dir server/target/alt`.

## Checks

From `simulation/`:

```
uv run tools/validate.py
uv run tools/check_refs.py
cargo test --release --manifest-path server/Cargo.toml
```

## Docs

- `simulation/docs/certifications.md`: clouds, and adding a certification or microcredential
- `simulation/docs/projects.md` and `explainers.md`: content formats and rules
- `simulation/tools/authoring/`: writing guides for projects (`GUIDE.md`), labs (`LABS.md`), questions (`BANK.md`) and code drills (`CODE.md`)
