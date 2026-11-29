# Certification Simulation

Offline study and exam simulator for cloud certifications. First certification: AWS Certified Machine Learning Engineer - Associate (MLA-C02).

- Today: a daily plan built from your exam date
- Projects: guided scenarios with a 5-question check
- Exam: timed mock exams with review
- Practice, Progress and Reference pages

## Run

```
cd simulation
uv run --no-project tools/serve.py
```

Open http://127.0.0.1:8000. Progress is saved in the browser (localStorage).

## Checks

```
uv run tools/validate.py
uv run tools/check_refs.py
```

Adding another certification: see `simulation/docs/certifications.md`.
