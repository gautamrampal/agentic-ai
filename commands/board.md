---
description: Pipeline state and the next command
allowed-tools: Read, Bash(git:*)
---

## State

- Board: @docs/tasks/BOARD.md
- Branch: !`git branch --show-current`
- Commits: !`git log --oneline -8`

## Task

Report, in this order and nothing else:

1. Which stage the project is in (intake / PRD / architecture / scaffold /
   build / release).
2. Counts by status.
3. The task in flight, its state, which agent owns it.
4. Anything blocked and what on.
5. The single next command to run.

If the board disagrees with git history, say so first. The board is
authoritative for intent, git for reality, and a gap means an agent stopped
without updating its status.
