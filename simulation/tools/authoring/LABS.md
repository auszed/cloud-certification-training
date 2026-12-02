# Writing a lab (.lab)

One `.lab` file covers one official objective of a microcredential: a broken system to repair in the browser, its diagram and 4 questions.
Read `examples/srv-queue-dlq.lab` first. It is the standard for length, tone and difficulty.

All commands run in `simulation/tools/authoring/`. Sources go in `work/<track>/` (git-ignored), for example `work/srv/srv-queue-dlq.lab`. The file name is the lab's id: track in lower case, then 1 to 3 words. It may be the same id as the objective's project.

## Steps
1. `uv run --no-project refs.py service/latest/guide/page.html ...` saves AWS docs pages in `docs/` (many are already there: `ls docs | grep -i <word>`). Read the pages for your objective. Never write a limit, default, setting name or behaviour from memory.
2. Write the `.lab` file with the Write tool (not a heredoc: apostrophes break it).
3. `uv run --no-project labs.py <cert> work/<track>/a.lab ...` must print `clean` for each file.
4. `uv run --no-project refs.py work/<track>/a.lab ...` must report 0 broken.

## Format: one item per line, in this order
```
skill 1.1.3
title  what is wrong, in the customer's words (3-7 words)
min    15-25
story  the customer, what the system does, what is wrong, what the learner must reach. 50-110 words.
ev     title of one piece of evidence            (2-4: logs, metrics, an event, a policy, a query result)
| text of the evidence, line by line
res    id [icon] | name | what it is              (2-6 resources; icon = file name in simulation/assets/<cloud>-icons/)
set    id | label                                 (one right option)
multi  id | label                                 (a list; every right option must be ticked)
o      an option          o*  the current one     o!  the right one     o*!  current and already right
| more lines of the same option (for policies, SQL, code; then leave the text after "o" empty)
task   what to reach, without saying which setting     (3-5 tasks)
fix    resource.setting resource.setting              (the settings this task checks)
ok     what the test shows when it is right
bad    what the test shows when it is wrong, a symptom and not the answer
hint   a question or pointer that leads to the setting
why    the reason, with the rule from the docs
cost   what costs money when you do this for real
do     a console step                                 (4-12)
see    a check that it works                          (2+)
del    a cleanup step
r      docs paths after https://docs.aws.amazon.com/   (3-9, can be several lines)
vt     title of the diagram
vc     id | label | what it does | what to watch for   (3-5 columns)
vn     one sentence under the diagram
q      question
a      column or - | option | note                    (a! = right; the note says why, in lower case, without "Correct" or "Wrong")
h      hint      e  explanation      qr  docs paths
```
No `|` inside options, notes or labels, except at the start of a continuation line.

## What makes a good lab
- **The evidence must prove every wrong setting.** A learner who knows the service finds each fault from the evidence, the story and the settings, without guessing. Add numbers, names and ARNs that can be compared.
- 7 to 14 settings. At least 2 are already right and stay as they are, so that changing everything is not a strategy. Three options are typical: the current one, the right one, and one that looks good but breaks something.
- Exactly one option is right. If another option would also work in real life, the story or the evidence must rule it out (cost, least privilege, time limit, a company rule).
- Every wrong setting belongs to exactly one task, and every task is broken at the start. Say in `bad` what the learner would see, for every wrong option of that task.
- Faults are the ones people really meet in the console: a wrong principal, a wrong key, a missing permission, a timeout that is too short, a filter that doesn't match. No trick spelling that isn't visible in the evidence.
- The tasks together must reach the official objective, with the same services. The lab on AWS is done in the console, so use the console's names for settings.
- The company, the system and the faults are our own. Never copy AWS's scenario: for Serverless no shipments or carriers, for Data Streaming no patients or clinical data, for Data Lakehouse no retail orders with vendors, for Data Visualization no streaming subscribers, for Securing Agent Identities no trading or rebalancing, for Databases for Agentic AI no customer intelligence.
- Real-account steps: complete enough to build it from nothing, cheap by default (small sizes, few requests). Say in `cost` what is billed while it exists. No prices, because they change. The cleanup deletes everything that was created.

## Questions
4 per file: 3 single (4 options), 1 multiple response (5 options, 2 right, the text ends with "(Select TWO.)"). They test the same objective with other situations than the lab: another setting, another symptom, the choice between two options. Wrong options are plausible and clearly wrong for a reason you can name. The right option must not stand out by its length: in a batch it may be the longest in at most 40% of the single questions, and the shortest in at most 40%.

## Rules
- Plain, concrete English in short sentences. Explain a term when it first appears. No em dashes, emojis or marketing words. Original text only.
- Account numbers: 111122223333 and 444455556666. Regions and names may vary. No real companies, people or keys.
- Names that changed: Amazon Data Firehose, Amazon Managed Service for Apache Flink, Amazon Quick (Quick Sight is its BI part), SageMaker AI. Lambda's maximum timeout is 1,800 seconds.
- Closed to new customers, never part of a solution: Bedrock Agents Classic, Kendra, SageMaker Model Monitor / Clarify / Ground Truth / Debugger, CloudTrail Lake, Audit Manager, Incident Manager, App Mesh, SNS message data protection.
- Don't touch content.db, git, the dev server or port 8000, or files outside your `work/<track>/` folder. `labs.py` and `build.py` only read the database.
