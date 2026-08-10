---
description: Scaffold the repo and generate the project CLAUDE.md
allowed-tools: Read, Write, Edit, Bash, Glob, Agent(developer)
disable-model-invocation: true
---

## Inputs

@docs/ARCHITECTURE.md
@templates/CLAUDE.template.md

## Task

Stand up the walking skeleton for the architecture above. Build it yourself, or
delegate as T-001 and review it hard — nothing downstream works without it.

Must exist and must run before you report:

1. The app shell, starting with one command, serving one real page or endpoint.
2. Database connection and the migration path, with the initial schema applied.
3. Lint config, wired to a single command.
4. Test runner, wired to a single command, with one passing end-to-end test that
   exercises the real stack.
5. `.env.example` with every variable named and no real values.
6. `.gitignore` covering env files, dependencies, and build output.
7. A health endpoint.

Then generate `CLAUDE.md` from the template, filled in for this stack: file map,
ownership table, security floor, definition of done, and the exact commands. One
screen and a half. Every agent loads it every session, so put in it only what you
would enforce in review.

Finally, prove it: run the lint and test commands and paste the output. A
skeleton that has never been run is not a skeleton.

Report: commands to run the app, lint, and test; what the one test covers; and
anything in the architecture you could not scaffold and why.
