# Projects

A project is an AWS solution told in 7 scenes on an isometric diagram: `#/projects/<id>/<scene>`.
Each project is written as an `addProjects([...])` file and loaded into `data/content.db` with `sim import`.
Projects not built yet are stubs (`addProjectStubs`: id, tag, track, domain, title, icons, skills); importing the project removes the stub with the same id. `validate.py` prints how many of the 107 skills built and planned projects cover.

## Fields

- `id`, `tag` ("GENAI 01"), `area`, `title`, `subtitle`, `level`, `minutes`
- `track`: ML or GENAI (must match the tag); `domain`: the exam domain the index files it under; `skills`: exam skill ids (the domain must match one)
- `chips`: 4 `{label, value}` (service model, scaling, you pay for, you manage)
- `zones`: dashed rectangles `{id, label, from:[gx,gy], to:[gx,gy], tone, labelAt?}`; `labelAt` is 0-1 along the top edge
- `nodes`: `{id, label, sub, shape, tone, at:[gx,gy], service?}`
  - shape: users, cube, slab, cylinder, disc, shield, stack, globe
  - tone: d1, d2, d3, d4, accent, bad, muted
  - service: a library id; clicking the block opens its entry in the side panel
  - icon: an icon id from `js/<cloud>-icons.js` (else the library entry's `icon`); drawn on a platform in its category color
  - info: a short note, required when there is no `service`
  - here: what the block does in this project (hover card and panel); optional steps, options, fit, instead, code (Python, colored)
  - Side panel, all optional, all about THIS project (shown above the library entry):
    - `here`: what the block does in this project, in plain words (falls back to `info`)
    - `steps`: "How it works here", in order: what comes in, what it does, what goes out
    - `options`: `{title, items:[[name, note]]}`, such as the models you can pick
    - `code`: `{title, src}`, a short Python (boto3) example of this block's part
    - `fit` / `instead`: "Why it fits here" / "Use something else when", naming the alternative;
      they replace the library's generic `useWhen` / `notWhen`. Exam tips always come from the library
- `flows`: `{id, kind, path:[nodeId, ...]}`; kind: request, response, private, retrieval, ingest, logs, alert (red: rejected data, alarms)
- `scenes`: exactly 7, in order: scenario, what, how, action, features, when, recap
  - `{kind, title, caption, show: [ids] | "all", focus: [ids], flows: [ids], callout?, cards?}`
  - `callout`: `{node, side?: right|left|top|bottom, title, lines:[...]}`
  - `cards`: `[{title, text}]`, shown under the caption
  - `notes`: `{nodeId: text}`, what a highlighted block does in this scene; shown on hover (use for focused blocks without the callout)
- `cheat`: `[[key, value]]`, shown on the recap
- `links`: `[{to, kind: needs|next|vs, why}]` to explainers
- `refs`: AWS docs URLs for every fact

Grid: one unit is 34 px across, 17 px down. Nodes need about 2.5 units between them so labels do not collide.

## Checklist

1. Check every fact in the AWS docs `.md` pages; add the page to `refs`.
2. No closed services as the answer (Clarify, Model Monitor, Debugger, Ground Truth, A2I, Bedrock Agents Classic).
3. `uv run tools/validate.py` and `uv run tools/check_refs.py`.
4. Open every scene in light and dark mode: callouts and the cheat sheet must not cover a node.

## Icons

All icons are in one list, `App.productIcons`, filled by one file per cloud. An id is used once across all clouds.

- **Azure** (`az-`) and **Google Cloud** (`gcp-`): official files, never changed, cropped or recolored. Microsoft permits its icons in diagrams, training materials and documentation, with the product name beside them. Google draws an own icon only for its main products; every other product uses the icon of its category (`gcp-c-`).
- **Databricks** (`dbx-`): our own 12 x 12 pixel drawings in `tools/authoring/databricks-icons.txt`.
- To add one, add a line to `tools/authoring/icons.txt` or a drawing, and run `icons.py` again (it needs the unpacked official sets).
- Not included yet: the icons of Microsoft Entra ID itself, Microsoft Fabric and Power BI. They are separate downloads from Microsoft.

### AWS

Official AWS Architecture Icons (release 2026-07-31), copied one by one into `assets/aws-icons/<id>.svg`
and registered in `js/aws-icons.js` with the AWS category and its color. Use the 48 px service icon
(`Architecture-Service-Icons/.../48/`), or a resource icon when it names the exact resource (S3 bucket, VPC endpoints).
Services without their own icon use the parent service's (S3 Vectors uses S3; Knowledge Bases and Guardrails use Bedrock).
