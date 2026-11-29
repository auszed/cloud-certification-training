# Writing an explainer

An explainer is a visual essay in `data/explainers/<id>.js`, registered with `addExplainers([...])` and listed in `data/manifest.js`.

## Page order

1. Hero: title, subtitle, minutes, skill badges
2. Intro paragraphs
3. The system end to end (`workflow`): each stage links to its section
4. Sections: scrolly steps beside a pixel widget
5. AWS services in this workflow (`services`)
6. Metrics to watch (`metrics`)
7. Exam lens (`examLens`), which marks the essay as read when it scrolls into view
8. Connected concepts (`links`, plus links from other explainers that point here)
9. Keep going (practice, `library`, lessons), then References (`refs`)

## Fields

| Field | Shape |
| --- | --- |
| `id`, `domain`, `skills`, `title`, `subtitle`, `minutes`, `sprite` | Basics. `domain` must match one of the skills |
| `intro` | Paragraphs; text in backticks renders as code |
| `sections` | `[{heading, widget, steps: [{title, text, state}]}]`. `state` is passed to `widget.show()` |
| `workflow` | `{title, nodes: [{id, label, sub, section}]}`. `section` is 1-based |
| `services` | `[{id, role}]`: a library id and what it does in this workflow |
| `metrics` | `[{name, measures, where, watch}]` |
| `links` | `[{to, kind, why}]`: `kind` is `needs`, `vs` or `next`; `to` is an explainer or planned id |
| `examLens`, `library`, `refs` | Exam tips, library ids, AWS docs URLs |

## Widgets

`App.widgets[name] = (stageEl, controlsEl) => ({show(state), destroy()})`, in `js/widgets/<name>.js` with a script tag in `index.html`. Draw on `App.pixel.stage(stageEl, 160, 100, draw)`. Pass integers to `S.line`: other values never end its loop. Glyphs of `S.text` are 6 px wide and 7 px tall, and a comma looks like a period.

## Checklist for the next explainer

1. Pick a planned entry in `data/explainers/planned.js`, then delete it there and reuse its `id` (the validator rejects an id used twice).
2. Check every fact in the AWS docs `.md` page, and add the page to `refs`.
3. Write `workflow`, `services`, `metrics` and `links`. Add library entries for any service that has none.
4. Run `uv run tools/validate.py` and `uv run tools/check_refs.py`, then check every step in the browser.
