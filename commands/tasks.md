---
description: Split the PRD into architecture-aware task files and seed the board
allowed-tools: Read, Agent(ba-analyst)
---

## Inputs

@docs/PRD.md
@docs/ARCHITECTURE.md

## Task

Delegate to `ba-analyst`: split the PRD into task files under `docs/tasks/`
using `templates/task-template.md`, and seed `docs/tasks/BOARD.md` with each as
`TODO`.

Pass the PRD, the architecture, and the template in the prompt. Tell it to use
the architecture's vocabulary and directory layout — tasks written against an
imagined design get rebuilt.

Hold the gate:

- Each task is one vertical slice — the screen or endpoint, the data access, and
  its tests together. Split anything horizontal.
- Criteria are Given/When/Then and observable in a browser, an API response, or
  the database.
- Dependencies are stated and the order builds start to finish.
- Every FR maps to at least one task; report any that do not.
- The first three tasks are the riskiest ones, not the easiest. Front-load what
  could invalidate the architecture.

Report as ID, title, dependencies — one line each.
