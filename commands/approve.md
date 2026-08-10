---
description: Approve, merge, and close a task
argument-hint: [T-XXX]
allowed-tools: Read, Bash(git:*), Bash(npm:*), Edit
disable-model-invocation: true
---

## State

- Branch: !`git branch --show-current`
- Diff: !`git diff main...HEAD --stat`

## Task

Close out $1 yourself. Do not delegate.

1. Re-read `docs/reviews/$1-review.md`. Verdict not `PASS` → stop and say why.
2. Re-run the suite yourself. An agent's green report is a claim; this is the
   evidence.
3. Read the diff in full. You are the last reader before this lands.
4. `git checkout main && git merge --no-ff task/$1-<slug> -m "Merge $1"`.
5. Set $1 `DONE` on the board.
6. Any waived MINOR finding: write the waiver and the reason into the task file.
7. Append one line to your memory if this taught you something about the
   codebase or the client.

Four lines: shipped, found, waived, next.
