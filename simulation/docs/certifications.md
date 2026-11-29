# Adding a certification

The simulator code is the same for every exam. A certification is data: one entry on the picker, one list of content files, and its own saved progress.

## Steps

1. **Picker entry.** Add an object to `data/certifications.js`: `id` (lowercase, for example `saa-c03`), `code`, `name`, `level`, `summary`, and optionally `video` and `poster`.
2. **Content folder.** Put the files in `data/<id>/`. (MLA-C02 was the first exam and its files sit directly in `data/`.)
3. **Content list.** In `data/manifest.js` add `App.manifests['<id>'] = [...]` with the files in load order: the guide first, then visuals, library, questions, lessons, explainers, projects.
4. **Guide.** `<id>/guide.js` calls `setGuide({...})`. The code reads these fields from it:
   - `exam`, `code`, `previousCode`, `description`, `dates`, `gaDate` (optional)
   - `formats.standard` and optionally `formats.beta`: `label`, `questions`, `minutes`, `simNote`
   - `domains`: `id`, `name`, `weight`, and `tasks` with `skills` (`id`, `short`, `text`, `new`)
   - `tracks`: the project tracks, for example `{"ML": "Machine learning"}`
5. **Questions and projects.** Same shapes as MLA-C02; see `docs/projects.md` and `docs/explainers.md`. Every question and project names skills from the guide.
6. **Video (optional).** `tools/make_video.py` renders the MLA-C02 explainer; copy it and change the scenes.

## Catalog and role paths

- `data/certifications.js` lists all 23 credentials (13 certifications, 10 microcredentials). Each has `type` (`certification` or `microcredential`) and `status` (`ready` or `planned`); only `ready` ones can be opened and need a `code`.
- `data/roles.js` holds 30 job roles, each with up to 5 steps of credential ids (business, foundational, associate, microcredential, professional, deepDive). The paths follow the role picker on the AWS Skill Builder certification page as read in November 2026; descriptions are our own words. The validator checks that every id exists in the catalog.
- The chosen role is saved under `examSim.role` and shared by all credentials. Page: `#/roles` (`js/roles.js`).

## What is separate per certification

- Loaded content: only the selected certification's files are loaded (`js/loader.js`).
- Progress: saved in the browser under `examSim.<id>`; the selection is `examSim.cert` (`js/store.js`).
- Backup files are named `<id>-progress-<date>.json`.

## Limits today

- `tools/validate.py` reads the first guide it finds, so it validates one certification's content. Extend it when the second one is added.
- Explainer widgets (`js/widgets/`) are loaded for every certification from `index.html`.
- The pass estimate assumes a 720 pass mark and 50 scored questions (`js/stats.js`, `js/review.js`).

## Checks

```
uv run tools/validate.py
uv run tools/check_refs.py
```
