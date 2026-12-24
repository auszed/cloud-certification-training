# Certification Simulation

An offline study and exam simulator for cloud certifications. It runs locally, in the browser or as a desktop app: a small Rust server serves the site and its content from SQLite.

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
- **Code**: fill the blank in real cloud code (SDKs, CLI, policies, templates, config files, queries), with what each component does. Ready: MLA-C02, Developer Associate, Data Engineer Associate, GenAI Developer Professional, DevOps Professional, CloudOps Associate, Solutions Architect Associate and Professional, Security Specialty, AZ-305, Cloud Practitioner, AI Practitioner, AZ-900 and all 10 microcredentials; the other certifications follow
- **Exam**: timed mock exams with review
- **Labs** (microcredentials): repair tasks with checks, hints and a timed run
- **Projects**: guided architecture scenarios in seven animated scenes, each ending with a short check
- **Progress** and **Reference**
- **Architecture Builder** (on the cloud menu): drop products of any cloud on a board and connect the ones that work together

All content is original. Facts come from the official documentation, and every project links its sources. Product icons belong to their owners; the Databricks icons are our own drawings.

## Run

The simulator runs in the browser or as an installed desktop app. Both use the same site and the same Rust server code. On Windows the browser version runs without Rust. Everything else needs [Rust](https://rustup.rs) (on Windows, with the MSVC toolchain).

| Platform | How | Status |
|---|---|---|
| Browser, no install | open `simulation/index.html` | Ready |
| Browser, with server | `simulation\start.cmd` or `start.sh` | Ready |
| Browser, with Docker | `docker compose up --build` | Ready |
| Windows | Tauri app, `.exe` installer | Ready |
| Linux | Tauri app, `.deb` / `.AppImage` | Builds with the same code, not tested yet |
| macOS | Tauri app, `.app` / `.dmg` | Builds with the same code, not tested yet |
| Android, iOS | Tauri mobile | Not set up yet |

### In the browser

**Without installing anything** (any computer, also where security software blocks programs): double-click `simulation/index.html`, or open it with Ctrl+O in the browser. The content comes from `simulation/data/offline/`, and progress is kept in the browser only.

**With the server**, progress is also saved to `data/progress.db`.

**Windows** (no Rust needed, it uses the prebuilt `simulation/bin/windows/sim.exe`):

```
simulation\start.cmd
```

**Linux / macOS** (builds the server with Rust on first run):

```
simulation/start.sh
```

Then open http://localhost:8000 and pick a cloud and a certification. Each one has its own address, for example http://localhost:8000/#/mla-c02/overview. The server listens on 127.0.0.1 only. Stop it with Ctrl+C. To use another port, add `--port 8080`. Both scripts work from any folder.

To build the server yourself instead, from `simulation/`:

```
cargo run --release --manifest-path server/Cargo.toml -- serve
```

After changing the content database by hand, run `sim export` to refresh `data/offline/` (`import` does it by itself). After changing the Rust code in `simulation/server/`, refresh the prebuilt exe: `cargo build --release --manifest-path server/Cargo.toml`, then copy `server/target/release/sim.exe` to `bin/windows/sim.exe`. Content changes don't need this.

### With Docker

One container runs the Rust server, which serves both the API (SQLite) and the site. No Rust is needed on the host. From the repo root:

```
docker compose up --build
```

Then open http://localhost:8000. Stop it with `docker compose down`. Progress is kept in the Docker volume `cert-sim_progress`, so it survives restarts and rebuilds. It is separate from the browser version's `data/progress.db`. After pulling new content or code, run `docker compose up --build` again.

### As a desktop app

The app is in `simulation/src-tauri/`. It starts the same server inside the app on a free local port and opens a window on it. Install the Tauri CLI once:

```
cargo install tauri-cli --version "^2" --locked
```

**Windows.** WebView2 is part of Windows 10 and 11. From `simulation/src-tauri/`:

```
cargo tauri build
```

This writes the installer to `src-tauri/target/release/bundle/nsis/Certification Simulation_0.1.0_x64-setup.exe`. Run it, then start "Certification Simulation" from the Start menu.

**Linux** (Debian/Ubuntu). Install the system libraries, then build on the Linux machine itself:

```
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
cargo tauri build --bundles deb,appimage
```

You'll find the packages in `src-tauri/target/release/bundle/deb/` and `bundle/appimage/`. Install the `.deb` with `sudo apt install ./<file>.deb`, or make the `.AppImage` executable and run it.

**macOS.** Install the Xcode command line tools (`xcode-select --install`), then run `cargo tauri build --bundles app,dmg` on the Mac.

Each platform has to be built on that platform. While you work on the site, run `cargo tauri dev` from `src-tauri/` to open the app without installing it.

**Android and iOS** are not set up yet. Android needs Android Studio (SDK, NDK, JDK) and then `cargo tauri android init`. iOS needs a Mac with Xcode and then `cargo tauri ios init`.

## Data

- `simulation/data/content.db`: all questions, guides, visuals and projects. It is committed to git. The desktop app bundles a copy.
- `simulation/data/offline/`: the same content as script files, so `index.html` opens without the server. Generated by `sim export` and `sim import`, and committed.
- `simulation/data/progress.db`: your answers and settings in the browser version. It is never committed. A copy is also kept in the browser.
- The desktop app keeps its own progress in its app data folder (on Windows, `%APPDATA%\com.certsim.desktop\progress.db`), separate from the browser version.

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
- `simulation/tools/authoring/`: writing guides for projects (`GUIDE.md`), labs (`LABS.md`), questions (`BANK.md`) and code drills (`CODE.md`), with their tools
