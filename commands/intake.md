---
description: Interrogate the client SOW for gaps, ambiguities, and unpriced scope
argument-hint: [anything the SOW does not say that you already know]
allowed-tools: Read, Glob, Agent(ba-analyst)
---

## Source documents

!`ls -1 docs/sow/ 2>/dev/null || echo "NOTHING IN docs/sow/ — stop and tell me to put the SOW there first"`

## Task

Delegate to `ba-analyst`. Its context is empty, so the prompt must tell it:

- to read every file in `docs/sow/`, annexures and pricing table included,
- to follow `templates/intake-template.md`,
- anything I have added here that the SOW does not say: $ARGUMENTS

Ask for `docs/INTAKE.md` only. No PRD yet.

Then hold Gate 0a before reporting to me:

1. Every SOW deliverable is listed with its section reference.
2. The ambiguity register has a cost range on each entry, not just a note.
3. Implied-but-unpriced scope is called out explicitly.
4. The questions are answerable by a non-technical client in one sentence each,
   and there are at most fifteen.

Give me the questions as a numbered list I can paste into an email, and stop.
Do not answer them yourself, and do not guess what the client meant.
