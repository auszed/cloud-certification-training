# Certification Simulation

Offline study and exam simulator for cloud certifications. First certification: AWS Certified Machine Learning Engineer - Associate (MLA-C02).

- Today: a daily plan built from your exam date
- Projects: guided scenarios with a 5-question check
- Exam: timed mock exams with review
- Practice, Progress and Reference pages

## Run

Needs Rust (MSVC toolchain). From `simulation/`:

```
cargo run --release --manifest-path server/Cargo.toml -- serve
```

Open http://localhost:8000. Content is in `simulation/data/content.db` (SQLite, read through rusqlite). Progress is saved in `simulation/data/progress.db` (not committed) and in the browser.

## Content

New content files (`addQuestions([...]);` and the other add* formats) are loaded with:

```
cargo run --release --manifest-path server/Cargo.toml -- import --cert <id> <file.js>...
cargo run --release --manifest-path server/Cargo.toml -- stats
```

An existing id is updated in place.

## Checks

```
uv run tools/validate.py
uv run tools/check_refs.py
cargo test --release --manifest-path server/Cargo.toml
```

Adding another certification: see `simulation/docs/certifications.md`.
