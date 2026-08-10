# Agent pipeline handbook

**For running real client projects in Claude Code, starting from a scope of work
your BA wrote by hand.**

The first tutorial (`TUTORIAL.md`, with the CRM) teaches the mechanics: what a
subagent is, how hooks fire, how commands work. This handbook is the operating
manual for the version you actually use — stack-agnostic, SOW-first, with the
tech lead in charge of every technical decision.

Read the tutorial once for the mechanics. Read this one every project.

---

## What changed from the demo pipeline

Two structural corrections, both from your workflow.

**1. The scope of work is an input, not an output.**

A human BA wrote it, the client signed it, and it is a commercial document —
written to close a deal, not to be built from. So the agent BA's first job is
not authorship, it is **interrogation**: find the phrases that permit two
readings with a 3x cost difference between them, the work that is implied but
unpriced, and the fifteen questions worth asking the client before anyone opens
an editor. That is `docs/INTAKE.md`, and it is the highest-return artifact in
the whole pipeline — it is the only one that can still save you money.

**2. The tech lead owns the stack, so architecture happens before tasks.**

In the demo, the stack was fixed in `CLAUDE.md` before anything started. Here
nothing is fixed. The PRD is deliberately **technology-free**, the tech lead
reads it and decides, writes ADRs, scaffolds the repo, and *generates*
`CLAUDE.md` from the decisions. Only then does the BA write tasks.

The ordering is the whole point. A task written before the architecture exists
is written against an imagined one, and you pay for it twice.

---

## The nine stages

| # | Stage | Command | Who decides | Output |
|---|---|---|---|---|
| 0 | SOW arrives | — | human BA | `docs/sow/` |
| 1 | Intake and gap analysis | `/intake` | ba-analyst proposes | `docs/INTAKE.md` |
| 2 | Client answers | — | **you and the client** | `docs/DECISIONS.md` |
| 3 | PRD, stack-free | `/prd` | ba-analyst | `docs/PRD.md` |
| 4 | Stack and ADRs | `/architect` | **tech-lead** | `docs/adr/`, `ARCHITECTURE.md` |
| 5 | Scaffold + conventions | `/bootstrap` | tech-lead | repo skeleton, `CLAUDE.md` |
| 6 | Task breakdown | `/tasks` | ba-analyst | `docs/tasks/` |
| 7 | Build loop | `/build` `/verify` `/approve` | developer, qa-reviewer, tech-lead | merged commits |
| 8 | Release | `/release` | deployer executes, **you** approve prod | deployed build |

Stages 1–6 happen once per project and take a day or two of your attention.
Stage 7 repeats per task and is where the unattended running happens. Stage 8 is
the one you never fully automate.

---

## Setup, once per project

```powershell
# Windows
.\install.ps1 -Target C:\projects\acme-portal
cd C:\projects\acme-portal
copy $HOME\Downloads\acme-sow.pdf docs\sow\
git init ; git add -A ; git commit -m "Agent kit"
claude --agent tech-lead
```

```bash
# macOS / Linux / WSL
./install.sh /srv/projects/acme-portal
cd /srv/projects/acme-portal
cp ~/Downloads/acme-sow.pdf docs/sow/
git init && git add -A && git commit -m "Agent kit"
claude --agent tech-lead
```

On Windows, read `WINDOWS.md` once before the first project.

Before your first project, spend twenty minutes on
`templates/stack-profiles.md`. It ships filled in for a single Ubuntu VPS with
Apache, PM2, MariaDB, PHP-FPM, and bare-git deploys — edit it to match whatever
you are actually running. That file is what stops an agent from choosing
something elegant that you cannot deploy on a Tuesday night, and it is the
single most valuable customisation in the kit.

After `/bootstrap`, fill in `.claude/pipeline.json` so the hooks know this
project's commands:

```json
{
  "appDir": "app",
  "lintCommand": "npm run --silent lint",
  "testCommand": "npm run test:e2e",
  "reviewerPaths": ["app/tests/", "docs/reviews/", "docs/tasks/BOARD.md"]
}
```

---

## Stage 1 — intake

```
/intake
```

The BA reads every file in `docs/sow/` — annexures and the pricing table
included, because that is where scope hides — and produces the intake document.

**Read the ambiguity register first.** For a typical SOW you should see entries
like *"user management"* (does that include roles, or just add/remove?), *"basic
reporting"* (three fixed reports, or a builder?), *"integrate with their
existing system"* (which one, what protocol, who owns the credentials?), and
*"mobile friendly"* (responsive, or an app?). Each with a cost range.

If the register is thin, the BA has been agreeable rather than useful. Push:

```
The register has four entries and three of them are cosmetic. Re-read §3 and §5
and tell me every phrase where the cheapest reading and the most expensive
reading differ by more than a day of work.
```

Then send the numbered questions to the client. This is a human step, and it
should stay one — an agent must not correspond with your client.

## Stage 2 — decisions

Write the answers into `docs/DECISIONS.md`, keeping the question numbers so the
trace survives from SOW → question → answer → requirement → task → test. When
the client later says "we never asked for that", the trace is the answer.

Anything agreed after signing goes in the variations table, dated, when it
happens. Not at invoicing.

## Stage 3 — PRD

```
/prd
```

Check three things and nothing else, because everything downstream inherits
them:

- **Traceability.** Every SOW promise either produced a requirement or is on the
  "not covered" list. A promise that quietly vanished is the beginning of a
  dispute.
- **NFRs carry numbers.** Concurrency, row counts, response time, browsers,
  retention. You pick the stack from this section, so "should be fast" is
  worthless and you should send it back.
- **Zero technology.** If the PRD says "React" or "Redis", it has made your
  decision for you before you made it.

## Stage 4 — the stack decision

```
/architect
```

Yours personally; the command is user-only so it cannot fire on the model's
initiative. The lead reads the NFRs first, chooses from your profiles, and
writes one ADR per expensive-to-reverse decision.

The rule that makes ADRs worth the time: **each one names the options it
rejected and why.** An ADR with one option in it is a preference wearing a
document's clothes. In six months the rejected paragraph is the only part you
will reread.

Push back when the reasoning is thin:

```
ADR-0002 picks Postgres over MariaDB but the reasons apply to both. What does
this project do that MariaDB cannot, given the box already runs MariaDB and
nothing else here needs Postgres?
```

Expect the lead to land on the boring option most of the time. That is the
correct behaviour, not a lack of ambition — the interesting decisions should be
in the product, not the runtime.

## Stage 5 — scaffold

```
/bootstrap
```

The walking skeleton: runs with one command, connects to the database, has a
migration path, a lint command, a test command, one passing end-to-end test,
`.env.example`, `.gitignore`, and a health endpoint.

Do not skip the test. The developer's definition of done and the reviewer's
entire method assume a test command that exists and passes; if the skeleton
lacks one, every downstream agent quietly improvises, and you will discover it
at task nine.

Then read the generated `CLAUDE.md` line by line. It is the file every agent
loads in every session for the rest of the project. Cut anything you would not
enforce in review — a rule that is not enforced teaches agents that rules are
decorative.

## Stage 6 — tasks

```
/tasks
```

Six to twelve tasks for a typical small project. Check:

- Vertical slices, never layers. "Build the customer model" cannot be reviewed
  in a browser; "add a customer" can.
- Criteria observable in a browser, an API response, or the database.
- **The first three tasks are the riskiest, not the easiest.** Front-load
  whatever could invalidate the architecture — the integration, the unusual
  permission model, the import. Finding out in week one is cheap; week five is
  not.

Commit the plan before any code exists:

```bash
git add docs && git commit -m "Plan: intake, PRD, architecture, tasks"
```

## Stage 7 — the build loop

```
/build T-003        →  Gate 1
/verify T-003       →  Gate 2
/approve T-003      →  merge
```

or, once you trust the loop for a class of task:

```
/ship-next
```

Run supervised for the first three tasks of every project, whatever your
experience with the kit. You are calibrating *this* codebase's agents on *this*
architecture, and the first three tasks are where you find out that the
scaffold's conventions were unclear.

`/clear` between tasks. All the state is in files, so a cleared context loses
nothing and a full one degrades everything.

## Stage 8 — release

```
/release T-001..T-006
```

Gate 3 is yours: every task DONE, the suite green on the merge commit,
migrations reversible or the irreversible step named, a rollback command you
have read, and your explicit approval of this specific release.

The deployer handles staging and writes the runbook. **Production stays manual**
until you have watched the same runbook work three times, and even then keep the
irreversible steps under your own hand. There is no upside to an agent running
an irreversible command against a client's live data unattended, and one bad
evening costs more than the automation ever saved.

---

## The client-work rules that are not in the demo

**One repo per engagement, agents committed with it.** The agent files are
project artifacts. Six months later, the reason a convention exists is in
`CLAUDE.md` and the ADR, sitting next to the code.

**The traceability chain is the deliverable, not just the code.** SOW §3.2 →
INTAKE Q7 → DECISIONS #7 → FR-12 → T-005 → AC-3 → `customers-create.spec.js` →
review verdict. When the client asks whether something was in scope, you open
one file. This is the part clients never pay for explicitly and always benefit
from.

**Variations get recorded when they happen.** The moment a client asks for
something outside the SOW, it goes in `docs/DECISIONS.md` with a date and an
impact note. Then re-run `/prd` and `/tasks` for the affected area. The agents
will happily absorb scope creep silently — they have no commercial interest —
so this discipline has to be yours.

**Never let an agent talk to the client.** Draft with it, send yourself. The
intake questions are for you to send; a review verdict is internal language.

**Secrets never enter the pipeline.** `guard-secrets.sh` blocks committing
anything env-shaped, settings deny reading `.env`, and the deployer is
instructed never to print a value. Keep it that way even when it is
inconvenient, especially then.

---

## Where to spend your attention

You have a fixed amount of review capacity. Spend it in this order:

1. **The intake ambiguity register.** Highest return in the project. One
   afternoon here saves weeks.
2. **The ADRs.** Expensive to reverse, cheap to argue about now.
3. **`CLAUDE.md` after bootstrap.** Every session inherits it.
4. **The first three task reviews.** Calibration.
5. **Everything after that.** Spot-checks and the four-line reports.

The failure mode is the reverse: skimming the intake, accepting the stack, and
then reading every diff by hand for two months. That is doing the agents' work
while skipping your own.

---

## Reference

```bash
./install.sh /path/to/project      # set up a project
claude --agent tech-lead           # every session starts here

/intake      SOW → gaps, ambiguities, questions
/prd         SOW + answers → stack-free PRD
/architect   PRD → stack decision + ADRs          (you, personally)
/bootstrap   ADRs → scaffold + CLAUDE.md          (you, personally)
/tasks       PRD + architecture → task files
/build       implement one task
/verify      review one task
/approve     merge one task                       (user-only)
/ship-next   the whole build loop, unattended     (user-only)
/release     Gate 3 → staging + runbook           (user-only)
/board       where are we, what next
```

**The five rules that carry the design**

1. One writer per path. Enforce it with a hook, not a sentence.
2. The author never tests their own work.
3. Every handoff is a file, so every handoff is auditable.
4. Reports are claims; diffs and test output are evidence.
5. A gate you have never seen fail is not a gate.
