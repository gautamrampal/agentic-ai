---
description: Gate 3, then a staging release and a production runbook
argument-hint: [tag or task range]
allowed-tools: Read, Bash(git:*), Bash(npm:*), Write, Agent(deployer)
disable-model-invocation: true
---

## State

- Board: @docs/tasks/BOARD.md
- Log: !`git log --oneline -15`

## Task

Hold Gate 3 yourself before delegating anything:

1. Every task in $ARGUMENTS is `DONE` on the board and merged in git.
2. The full suite passes on the merge commit — run it, do not take a report.
3. Migrations are reversible, or the irreversible step is named in your report.
4. A rollback command exists and you have read it.
5. I have approved this specific release. If I have not, stop here and ask.

Then delegate to `deployer`: write `docs/releases/REL-<date>.md`, deploy to
staging, run the post-deploy checks, and report.

Production is mine to run. Give me the runbook and the rollback command, and do
not execute it.
