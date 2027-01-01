# Adding a certification

The simulator code is the same for every exam. A certification is data in `data/content.db` (tables in `server/schema.sql`): one row on the picker, its guide, questions and items, and its own saved progress.

## Clouds

| Cloud | Id | Shared rows in `items` | Icon ids | Credential ids |
|---|---|---|---|---|
| AWS | `aws` | `''` | no prefix | `cloud-practitioner`, `mc-serverless` |
| Azure | `azure` | `azure` | `az-` | the exam code: `az-104` |
| Google Cloud | `gcp` | `gcp` | `gcp-` | `gcp-cloud-architect` |
| Databricks | `databricks` | `databricks` | `dbx-` | `dbx-data-engineer-associate` |

- `js/clouds.js` lists the clouds: names, level order, step labels, docs and training sites. `App.cloud()` is the cloud of the open page. Page texts use its name and never a fixed "AWS".
- Every row of `certifications` and `roles` has a `cloud`. A role only uses credentials of its own cloud.
- **Colors:** the `[data-cloud=...]` blocks in `style.css`, for light and dark mode. `--accent` is for text and lines, `--pop` for decoration and main buttons. `--mark` stays purple in every cloud, because selected answers, diagrams and canvases must not look like right, wrong or flagged.
- **Icons:** see `docs/projects.md`.
- **Planned rows and role paths** of Azure, Google Cloud and Databricks come from `tools/authoring/clouds.py`. It keeps the rows that are `ready`. `clouds.py ready <id>` releases a finished certification.
- Google Cloud and Databricks exams have no exam code. Give the `code` in their guide a value that no other cloud uses, for example `DBX-DEA`, because the address is made from it. `clouds.py ready` takes it from there.

## Steps

1. **Picker entry.** The credential is already in the `certifications` table as `planned`; change it by importing an updated `addCertifications([...])` file. Add its `code` (from the official exam guide) and set `status` to `ready` when its content is complete. Optional: `video`, `poster`.
2. **Content files.** Write each batch as a file such as `addQuestions([...]);` and load it with `sim import --cert <id> <file.js>` (see README). Rows keep their load order; a re-imported id is updated in place.
3. **Shared items.** Diagrams and service pages stored with `cert = ''` (AWS) or the cloud id are loaded for every certification of that cloud, so a new exam reuses them and imports only its own extra diagrams. A certification's own diagram with the same id replaces the shared one.
4. **Guide.** A `setGuide({...})` file imported with `--cert <id>`. The code reads these fields from it:
   - `exam`, `code`, `previousCode`, `description`, `dates`, `gaDate` (optional)
   - `formats.standard` and optionally `formats.beta`: `label`, `questions`, `scored`, `unscored`, `minutes`, `simNote`. Where a provider publishes less: `questionsText` (instead of the scored and unscored counts), `facts` (extra lines) and `cases` (case studies per mock exam)
   - `scale`: `{"min": 100, "max": 1000, "pass": 720}`, the score scale and pass mark from the exam guide (results, pass estimate and readiness use it)
   - `domains`: `id`, `name`, `weight` (with `range`, such as "25-30%", when the provider publishes a range; the weight is then its middle, scaled so that all weights add up to 100), and `tasks` with `skills` (`id`, `short`, `text`, `new`)
   - `tracks`: the project tracks, for example `{"ML": "Machine learning"}`
5. **Questions and projects.** Same shapes as MLA-C02; see `docs/projects.md` and `docs/explainers.md`. Questions, service pages, diagrams and case studies are written as `.bank` files (`tools/authoring/BANK.md`), projects as `.pj` files (`tools/authoring/GUIDE.md`). Every question and project names skills from the guide.
6. **Video.** Add the certification's texts to `tools/video_specs.py` (keyed by URL slug, facts from the exam guide, `cloud` unless it is AWS: the video takes the colors of its cloud from `style.css`), render with `uv run tools/make_video.py --cert <slug>` (writes `video/<slug>-explainer.mp4` and `.jpg`), and set `video` and `poster` in the catalog row. The Overview page shows it.

## Catalog and role paths

- The `certifications` table lists 71 credentials: 22 of AWS (12 certifications, 10 microcredentials), 26 of Azure (all ready), 15 of Google Cloud and 8 of Databricks (all ready). Advanced Networking - Specialty (ANS-C01) was removed on 2026-12-01: AWS retires it after 2026-12-31 with no successor. Each has `type` (`certification` or `microcredential`) and `status` (`ready` or `planned`); only `ready` ones can be opened and need a `code`. Planned ones need a `page`, the official exam page.
- The `roles` table holds 59 job roles (30 AWS, 13 Azure, 11 Google Cloud, 5 Databricks), each with up to 5 steps of credential ids (business, foundational, associate, microcredential, professional, deepDive). The AWS paths follow the role picker on the AWS Skill Builder certification page as read in November 2026; the paths of the other clouds and all descriptions are our own. The validator checks that every id exists in the catalog.
- The chosen role is saved per cloud, under `examSim.role` (AWS) or `examSim.role.<cloud>`. Page: `#/<cloud>/roles` (`js/roles.js`).

## URLs

- `#/` is the cloud menu, `#/<cloud>` its certifications and `#/<cloud>/roles` its role paths. The old `#/roles` opens `#/aws/roles`.
- A certification's pages live under its slug, the exam code in lower case (the id while it has no code): `#/mla-c02/overview`, `#/clf-c02/projects`, `#/aif-c01/exam`. `#/<slug>` alone opens Today.
- Opening a link of another certification switches to it and reloads (`js/router.js`). Old links without a slug, such as `#/projects`, are rewritten to the loaded certification.

## What is separate per certification

- Loaded content: only the selected certification's content is fetched, from `/api/content/<id>` (`js/loader.js`).
- Progress: saved under `examSim.<id>` in the browser and in `data/progress.db`; the selection is `examSim.cert` (`js/store.js`).
- Backup files are named `<id>-progress-<date>.json`.

## Limits today

- Explainer widgets (`js/widgets/`) are loaded for every certification from `index.html`.
- Question types are single and multi-response. Ordering, matching, drag and drop and hot area topics are asked as choices.

## Case studies

- A case study is an item of the kind `case`: `id`, `title`, `summary` and `sections` (`title`, and `text` or `items`). Its 4 to 6 questions name it in `case`.
- The scenario is shown as tabs above each of its questions (`js/cases.js`). In a mock exam a case study is one block at the end, and its questions count toward the weights of their domains.
- Case study questions are practiced from the case study, not from skill or domain practice.

## Code drills

- A code drill is an item of the kind `code` (`addCodeDrills`): a snippet with one `____` and 4 choices, shown on the Code page (`js/code.js`). It has the fields of a single question (`options`, `answer`, `optionNotes`, `explanation`, `refs`) plus `kind`, `lang`, `component`, `title` and `code`.
- Results go to `code` in the saved progress, apart from the exam answers, so they don't change readiness or Progress.
- After an answer, a question shows the code of every API method it names (`App.codeRow`). The method is matched with the `api:` and `iam:` entries in `verify`.
- `verify` proves the right answer against the current libraries and AWS APIs (`tools/authoring/codecheck.py`). Writing guide: `tools/authoring/CODE.md`.

## Microcredentials

A microcredential is a hands-on lab without multiple-choice questions, so it has labs instead of mock exams (`js/labs.js`, `js/labinfo.js`):

- Its guide has `lab` (`minutes`, `rules`, `services`, `read`) instead of `formats` and `scale`. Each official objective is one skill of a single domain.
- Each skill has one lab (`addLabs`), one project and 4 questions. A lab is a broken system: `resources` with `settings` (`options`, current `value`, right `want`) and `tasks` that check some of them (`fix`). It passes when every task passes and no right setting was changed.
- `real` holds the steps, checks, cost and cleanup for doing the same in an AWS account. There are no templates, and nothing was deployed to test these steps.
- Guides, outlines and picker rows come from `tools/authoring/micro.py`. Labs and questions are written as `.lab` files (`tools/authoring/LABS.md`), projects as `.pj` files (`tools/authoring/GUIDE.md`). `tools/authoring/release.sh` checks, imports, tests and opens one microcredential. Videos come from `tools/make_lab_video.py`.

## Checks

```
uv run tools/validate.py              # catalog, roles, then every certification in content.db
uv run tools/validate.py --cert <id>  # one certification
uv run tools/check_refs.py            # official links in content.db
```

The validator also reports a key that appears twice in one JSON object (the last one would silently win).
