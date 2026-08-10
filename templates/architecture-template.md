# Architecture — <project>

> Tech lead, stage 4. The BA writes tasks against this document, so the seams
> matter more than the diagram.

## 1. Shape

One paragraph and one ASCII diagram. What talks to what.

## 2. Components

| Component | Responsibility | Owns which data |
|---|---|---|

## 3. Directory layout

```
<the tree the developer will actually see>
```

## 4. Data flow

The two or three paths that matter, step by step: a read, a write, an auth
check.

## 5. Cross-cutting decisions

Auth and session handling, validation, error handling and logging,
configuration, background work, file storage. One or two lines each, linking the
ADR that decided it.

## 6. Task seams

Where this splits into vertical slices the BA can turn into tasks. List them —
this is the part of the document the next stage consumes.

| Seam | Slice | Depends on |
|---|---|---|

## 7. Environments

Local, staging, production: what differs, and what must not.

## 8. Deployment and rollback

The deploy path in five lines or fewer, and the rollback command. If the
rollback cannot be written, say so here in bold — that is the finding.
