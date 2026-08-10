# Claude Code agent kit

A five-agent development pipeline that starts from a **human-written scope of
work** and ends at a deployed build. Stack-agnostic: the tech lead chooses the
technology per project.

```text
docs/sow/  ->  ba-analyst  ->  YOU  ->  ba-analyst  ->  TECH LEAD  ->  ba-analyst  ->  dev -> review -> lead  ->  deployer
 (human BA)    INTAKE.md    answers   PRD.md       stack + ADRs    tasks         build loop            release
                                    (no tech)      + scaffold
                                                   + CLAUDE.md
```

**Read [HANDBOOK.md](HANDBOOK.md).** This file is just the map.

## Install

**Windows (PowerShell):**

```powershell
.\install.ps1 -Target C:\projects\acme-portal
.\install.ps1 -User                  # agents + commands into $HOME\.claude
```

**macOS / Linux / WSL / Git Bash:**

```bash
./install.sh /path/to/project
./install.sh --user
```

On Windows, read [WINDOWS.md](WINDOWS.md) first—it is short and it covers the
three things that will otherwise bite you.

Then:

```bash
cd /path/to/project
cp ~/the-signed-sow.pdf docs/sow/
git init && git add -A && git commit -m "Agent kit"
claude --agent tech-lead
/intake
```

Requires Claude Code (2.1.x), `git`, and Node.js. The hooks are `.mjs` files run
with `node`, so they work identically on Windows, WSL, macOS, and Linux—no
bash and no `jq`.

## Before your first project

Edit `templates/stack-profiles.md`. It ships filled in for a single Ubuntu VPS
with Apache, PM2, MariaDB, PHP-FPM, and bare-git deploys. That file is the menu
the tech lead chooses from, and it is what stops an agent picking something
elegant you cannot deploy on a Tuesday night.

## What's here

```text
agents/       tech-lead, ba-analyst, developer, qa-reviewer, deployer
commands/     intake prd architect bootstrap tasks build verify approve
              board ship-next release
hooks/        guard-git, guard-secrets, guard-reviewer-writes, gate-dev
              (Node .mjs—cross-platform)
templates/    CLAUDE.md, intake, PRD, ADR, architecture, task, board,
              review, decisions, stack-profiles
install.ps1   Windows installer
install.sh    macOS / Linux / WSL installer
WINDOWS.md    native vs WSL, line endings, PowerShell gotchas
```

## The agents

| Agent | Owns | Cannot |
|---|---|---|
| `tech-lead` | stack, ADRs, scaffold, all gates, merges, releases | write features |
| `ba-analyst` | intake, PRD, tasks | choose technology, touch code |
| `developer` | one task, one branch | test its own work, merge, deploy |
| `qa-reviewer` | tests, verdicts | edit application code (hook-enforced) |
| `deployer` | staging release, runbook | run production unattended |

## Two rules worth knowing up front

**Architecture before tasks.** The PRD is deliberately technology-free. The tech
lead decides the stack, writes ADRs, and generates `CLAUDE.md`—and only then
does the BA write tasks. Tasks written against an imagined architecture get
rebuilt.

**The SOW is interrogated, not rewritten.** It is signed. The BA's job is to
find the phrases that permit two readings with a large cost difference between
them, and turn those into questions for the client.
