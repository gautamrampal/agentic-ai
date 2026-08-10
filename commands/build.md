---
description: Implement one task with the developer agent
argument-hint: [T-XXX]
allowed-tools: Read, Bash(git:*), Agent(developer)
---

## Board

@docs/tasks/BOARD.md

## Task

Target: $1 — if empty, the topmost `TODO` whose dependencies are all `DONE`.

Read `docs/tasks/$1.md` and pass its **full text** to `developer`, plus:

- the branch name `task/$1-<slug>`,
- the acceptance criteria restated as a numbered checklist,
- the ADRs the task depends on,
- if this is rework, the findings from `docs/reviews/$1-review.md` quoted
  verbatim — it never saw the review.

Then hold Gate 1:

1. Every criterion claimed met, with evidence.
2. Lint and test output present and passing.
3. `git diff main...HEAD --stat` touches only what the task named.
4. No secrets, no concatenated SQL, no unscoped tenant query, no unescaped user
   data in a template.
5. One commit named `$1: …` on the task branch.

Read the diff yourself before accepting the report. Fail → send it back with the
exact unmet item, not a general complaint.
