---
description: Choose the stack and write the ADRs — the tech lead does this personally
allowed-tools: Read, Glob, Grep, Bash, WebSearch, WebFetch, Write, Edit
disable-model-invocation: true
---

## Inputs

@docs/PRD.md
@templates/stack-profiles.md

## Task

This one is yours. Do not delegate it.

1. Read the non-functional requirements **first**. Volumes, concurrency,
   response time, retention, browser and device support, language, compliance.
   These constrain the stack; CRUD does not.
2. Choose from the profiles above. Anything outside that menu needs a written
   reason and my agreement — the cost is not the code, it is operating something
   for a year that nobody on this team has operated.
3. Where a version, a library's current state, or a compatibility question
   matters, search rather than recalling. Note what you checked and when.
4. Write one ADR per expensive-to-reverse decision, using
   `templates/adr-template.md`: language and framework, database, auth,
   rendering model, background jobs, file storage, deployment and rollback.
   Each ADR names the options considered and why the others lost. One option
   means you have not decided.
5. Write `docs/ARCHITECTURE.md`: components, data flow, directory layout, and
   the seams where work splits into tasks. The BA writes tasks against this, so
   the seams matter more than the diagram.

Report: the stack in one line, the ADRs written, the three decisions you are
least sure about, and what would change your mind about each.
