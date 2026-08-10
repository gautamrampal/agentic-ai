---
description: Independent review of a task
argument-hint: [T-XXX]
allowed-tools: Read, Bash(git diff:*), Agent(qa-reviewer)
---

## Task

Send `qa-reviewer` after $1. Its context is empty, so carry in the prompt:

- the full text of `docs/tasks/$1.md`, especially the criteria,
- the branch and `git diff main...HEAD --stat`,
- how to run the app and the test suite (from `CLAUDE.md`),
- the demo credentials,
- an instruction to exercise the running system first, then encode what it saw.

Hold Gate 2:

1. `docs/reviews/$1-review.md` exists and opens with a verdict line.
2. Every criterion maps to a named test.
3. It probed bad input, another user's record, and an unauthenticated call to
   the new route. Missing any of the three → send it back. A happy-path walk is
   not a review.
4. No open CRITICAL or MAJOR.

Report: verdict, findings by severity, next step.
