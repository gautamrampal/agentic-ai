# Board

Single source of truth for pipeline state. The agent owning the current state
updates this file; nobody else touches the status column.

`TODO → IN_PROGRESS → IN_REVIEW → (CHANGES_REQUESTED → IN_PROGRESS)* → APPROVED → DONE`

## Stage

- [ ] Intake (`docs/INTAKE.md`)
- [ ] Decisions (`docs/DECISIONS.md`)
- [ ] PRD (`docs/PRD.md`)
- [ ] Architecture (`docs/adr/`, `docs/ARCHITECTURE.md`)
- [ ] Scaffold (`CLAUDE.md`, one passing test)
- [ ] Tasks
- [ ] Build
- [ ] Release

## Tasks

| Task | Title | Status | Owner | Depends on | Branch |
|---|---|---|---|---|---|
| T-001 | | TODO | unassigned | none | |
