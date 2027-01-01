# Writing questions (.bank)

A `.bank` file holds service pages, comparison diagrams, questions and case studies of one part of an exam. `bank.py` compiles and checks it.
Read `examples/az305-logging.bank` first. It is the standard for length, tone and difficulty. For a Fundamentals exam read `examples/az900-cloud.bank` instead.

All commands run in `simulation/tools/authoring/`. Sources go in `work/<cert>/` (git-ignored). Microsoft Learn pages are saved in `docs/` as `az_<path>.md`.

## Steps
1. `uv run --no-project refs.py azure <path> <path>...` saves docs pages (the path after `https://learn.microsoft.com/en-us/`). Read them. Never write a number, limit, default, tier or feature from memory. If you can't confirm it, leave it out.
2. Write the `.bank` file with the Write tool (not a heredoc: apostrophes break it).
3. `uv run --no-project bank.py <cert> work/<cert>/a.bank work/<cert>/b.bank` must print `clean` for each file.
4. `uv run --no-project refs.py azure work/<cert>/a.bank ...` must report 0 broken.
5. AWS questions: after the import and export, `uv run codecheck.py --missing <cert>` must list no operations. Write a code drill (`CODE.md`) for each one it finds, because the answer shows the code of the methods it names.

## Format: one item per line
```
svc    id icon | Name | Category                     service page (library), shared by all exams of the cloud; id = icon id
sum    one or two sentences: what it is
use    when to choose it (2-4 lines)      not   when to choose something else, naming it (1-3 lines)
tip    what an exam asks about it (2-4 lines)
rel    ids of related service pages       doc   docs path of its overview page

vis    id | Title | Row label | Row label            comparison diagram; id starts with the exam code without "-"
vc     column id | Label | cell | cell               3-6 columns, one cell per row
vn     one sentence under the diagram

skill  1.1.1 visual-id                                the questions below belong to this skill and show this diagram
q      question
a      column or - | option | note                   a! = right; the note says why, in lower case, without "Correct" or "Wrong"
h      hint      e  explanation      qr  docs paths      l  ids of service pages (optional)

case   id | Title | one-sentence summary             a case study; put it at the end of the file or in its own file
cs     section title                                  the sections are tabs: Overview, Existing environment, Requirements, ...
ct     paragraph       ci   bullet                    of the section above
skill  ...  q ...                                     its 4-6 questions, each with its own skill line
```
No `|` inside texts. `inline code` in backticks. Lines that start with `> ` are a code block under the question or option above them; `|` is allowed there.

## Questions
- Single: 4 options, 1 right. Multiple response: 5 options, 2 right (or 6 and 3), and the text ends with "(Select TWO.)" or "(Select THREE.)". About 1 in 5 is multiple response.
- Architect level: a short situation of a fictional company with 2 or 3 requirements, and one option that meets all of them with the least cost or effort. The wrong options are real services that fail one named requirement. No trivia about menu names.
- Fundamentals level: ask what a thing is, what it is for, and which of four things fits a small everyday situation with one or two requirements. One or two sentences per question. No configuration details, no limits or sizes unless the exam's learning modules name them. A beginner must be able to learn the topic from the notes and the explanation alone.
- Every wrong note says which requirement the option misses. The explanation teaches the rule behind the choice in 1 to 3 sentences.
- Vary the situation, the asked service and the position of the right option. In a file, the right option may be the longest in at most 40% of the single questions, and the shortest in at most 40%.
- Order-of-steps and drag-and-drop topics are asked as choices.

## Case studies
A company of our own with an Overview (what it does, where), Existing environment (systems, sizes, problems) and Requirements (technical, security, cost, recovery times). 250 to 450 words. Every question needs the scenario to be answered, and its facts must rule out the wrong options. The 5 questions cover at least 3 domains of the exam.

## Rules
- Plain, concrete English in short sentences. Explain a term when it first appears. No em dashes, emojis or marketing words.
- Original text only: never copy questions, case studies (Contoso, Fabrikam, Litware and so on) or sentences from Microsoft or from exam sites.
- Current names: Microsoft Entra ID (not Azure AD), Microsoft Entra External ID, Microsoft Defender for Cloud, Azure Managed Redis, Microsoft Foundry.
- Retired services or services with a retirement date are never the right answer. When a docs page shows a retirement notice, use the replacement it names. See the list in `simulation/docs/sources/<cert>.md`.
- Don't touch content.db, git, the dev server or port 8000, or files outside your folder. `bank.py` only reads the database.
