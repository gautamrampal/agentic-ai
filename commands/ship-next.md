---
description: Run build → review → rework → merge on one task, unattended
argument-hint: [T-XXX]
allowed-tools: Read, Bash(git:*), Bash(npm:*), Edit, Agent(developer, qa-reviewer)
disable-model-invocation: true
---

## Board

@docs/tasks/BOARD.md

## Task

Run the full loop on $1, or the next ready `TODO`, without stopping between
steps:

1. `developer` implements → hold Gate 1.
2. `qa-reviewer` verifies → hold Gate 2.
3. `CHANGES_REQUESTED` → back to `developer` with findings quoted verbatim.
   Maximum two rework rounds.
4. `PASS` → merge, mark `DONE`.

Come back to me if: it fails review twice, a migration appears that the PRD did
not imply, the criteria contradict the PRD or an ADR, or a gate would need a
waiver at MAJOR or above.

Four lines at the end. Not a transcript.
