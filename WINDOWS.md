# Running this pipeline on Windows

Everything in the kit works on Windows. The enforcement layer is written in
Node (`.mjs`) rather than bash precisely so it does — no `jq`, no shell scripts,
no line-ending traps. This page covers what is genuinely different.

---

## 1. Native or WSL

Both work, and they are separate installs with separate config directories —
sign in to one and you are not signed in to the other.

**Native Windows** is the simpler path and the recommended default. Install
from PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
# or
winget install Anthropic.ClaudeCode
```

**Install Git for Windows as well.** It is no longer strictly mandatory —
without it, Claude Code falls back to using PowerShell as its shell tool — but
Git Bash gives you `grep`, `sed`, `find`, and friends, which is what most tools
and most agent-written commands assume. Skipping it means every command an agent
writes in bash syntax fails and it has to retry in PowerShell. Cheap install,
large friction saving.

**Choose WSL2 instead if** you already live in WSL, you want bash-tool
sandboxing, or the project's toolchain is Linux-first. Given you deploy to an
Ubuntu 24.04 VPS, WSL2 has a real advantage worth weighing: the dev environment
matches production, so path handling, file permissions, and shell scripts behave
the same locally as they do on the box. The cost is that your files should live
in the Linux filesystem (`\\wsl$\...`), not on `C:\`, or you pay a large I/O
penalty.

My suggestion: **native Windows plus Git for Windows** for the pipeline itself,
and WSL2 only if you find yourself fighting a project's toolchain. You can have
both installed; they coexist.

Verify with `claude doctor`.

---

## 2. What is Windows-specific in the kit

| Concern | How it is handled |
|---|---|
| Hooks | `.mjs` files run with `node`, invoked via `$CLAUDE_PROJECT_DIR`. No bash, no `jq` |
| Paths in hooks | Compared with separators normalised, so `C:\proj\app\src` matches `app/src/` rules |
| Permissions | `settings.template.json` lists both `Bash(...)` and `PowerShell(...)` rules, and the hook matcher is `Bash\|PowerShell` |
| Line endings | `.gitattributes` pins `eol=lf`. Without it, `core.autocrlf=true` rewrites shell scripts and they fail with a cryptic bad-interpreter error |
| Installer | `install.ps1` for PowerShell, `install.sh` for WSL and Git Bash |

Install:

```powershell
cd C:\tools\claude-agent-kit
.\install.ps1 -Target C:\projects\acme-portal
```

If PowerShell refuses to run the script, it is the execution policy, not the
script:

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Target C:\projects\acme-portal
```

---

## 3. Gotchas, in the order they will bite you

**Line endings.** Git on Windows defaults to `core.autocrlf=true`. Anything with
a shebang that gets checked out with CRLF fails to run. The kit ships a
`.gitattributes` that pins LF; keep it, and add it to any repo the agents work
in. This is why the hooks are Node rather than shell — a `.mjs` file does not
care about its line endings.

**Backslashes in commands.** Agents write forward-slash paths by habit. In Git
Bash they work; in PowerShell they mostly work; in CMD they do not. If you see
repeated path failures, either install Git for Windows or add a line to the
project's `CLAUDE.md`: *"Shell commands use PowerShell syntax and backslash
paths."* One line in `CLAUDE.md` fixes it for every agent in every session.

**`$CLAUDE_PROJECT_DIR` in the settings file.** Keep the hook commands exactly
as shipped, quoted. A bare relative path breaks the moment a hook runs with a
working directory other than the repo root, which happens more on Windows than
elsewhere.

**PowerShell hooks and the TUI.** There is a known issue where spawning
`powershell.exe` from a hook can wedge keyboard input in the Claude Code TUI.
Another reason the kit's hooks run under `node` instead. If you write your own
hooks, prefer Node for the same reason.

**Agent teams have no split-pane mode on Windows.** tmux and iTerm2 are the only
supported backends, so Windows Terminal and the VS Code integrated terminal fall
back to in-process. This reinforces the earlier advice: skip agent teams for
client work. Use `isolation: worktree` on the developer if you want parallelism.

**Playwright.** Works natively on Windows. `npx playwright install chromium`.
The reviewer's Playwright MCP server runs through `npx` and needs no special
handling. If your project lives in WSL but you launch Claude Code natively, the
browser and the app end up on different sides of the boundary — pick one side
and stay there.

**MySQL/MariaDB.** For the CRM demo, install MariaDB for Windows or run MySQL in
Docker Desktop. Do not point the demo at the production VPS database, however
convenient it looks.

---

## 4. Local stack, matching your VPS

Since production is Ubuntu with Apache, PM2, and MariaDB, keep the local side
close enough that surprises happen locally rather than on deploy:

- Node: same major version as the VPS. Use `nvm-windows` to pin it per project.
- MariaDB rather than MySQL locally, matching the server's flavour.
- Skip Apache locally — Express serves itself in development; the reverse proxy
  config belongs in the deployment ADR, not on your laptop.
- PM2 is a production concern too. Do not model it locally; `npm run dev` is
  fine.

Where local and production genuinely differ — path separators, case-sensitive
filenames, file permissions — say so in the deployment ADR. Case sensitivity is
the classic one: `require('./Routes/Auth')` works on Windows and fails on the
Linux box, and it will pass every one of your local tests first.

Worth adding to the generated `CLAUDE.md` for any project you deploy to Linux:

> Filenames and import paths are case-sensitive in production even though they
> are not locally. Match the file's case exactly.

---

## 5. Quick check that everything is wired

After installing into a project, from the repo root:

```powershell
echo '{"tool_input":{"command":"git push --force"}}' | node .claude\hooks\guard-git.mjs
echo $LASTEXITCODE     # expect 2, with a message on stderr
```

Exit code 2 means the hook is alive and blocking. Then run one real task and
deliberately ask the reviewer to edit application code — it must be refused. A
guardrail you have never seen fire is not a guardrail.
