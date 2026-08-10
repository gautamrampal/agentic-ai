---
description: Turn the SOW plus my answers into a stack-free PRD
allowed-tools: Read, Agent(ba-analyst)
---

## Inputs

@docs/INTAKE.md
@docs/DECISIONS.md

## Task

Delegate to `ba-analyst`: write `docs/PRD.md` from the SOW in `docs/sow/`, the
intake findings, and my answers above, following `templates/prd-template.md`.

Pass the decisions text in the prompt — do not assume it will read the file.

Hold Gate 0b:

1. Every requirement has an ID and is checkable by a tester who never read the
   SOW.
2. Every requirement traces to a SOW section, and every SOW promise either
   produced a requirement or appears on the "not covered" list.
3. Out-of-scope is not empty.
4. Non-functional requirements carry real numbers — volumes, concurrency,
   response time, retention, browsers. I choose the stack from these, so vague
   ones are worthless.
5. **No technology anywhere in the document.** Send it back if there is.
6. Unhappy paths are covered: empty state, duplicate data, bad input, expired
   session, another user's record, third-party failure.

Report: FR count, NFR count, unresolved `NEEDS DECISION` items, and any SOW
promise that produced no requirement.
