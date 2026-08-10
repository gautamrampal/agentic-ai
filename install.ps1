<#
  Install the agent kit into a project. Windows / PowerShell.

    .\install.ps1 -Target C:\projects\acme-portal
    .\install.ps1 -User          # agents + commands into $HOME\.claude

  Project scope is the default: agents, hooks, and settings belong in version
  control next to the code they govern.
#>
[CmdletBinding()]
param(
  [string]$Target,
  [switch]$User
)

$ErrorActionPreference = 'Stop'
$Kit = Split-Path -Parent $MyInvocation.MyCommand.Path

if ($User) {
  $dest = Join-Path $HOME '.claude'
  New-Item -ItemType Directory -Force -Path (Join-Path $dest 'agents'), (Join-Path $dest 'commands') | Out-Null
  Copy-Item "$Kit\agents\*.md"   (Join-Path $dest 'agents')   -Force
  Copy-Item "$Kit\commands\*.md" (Join-Path $dest 'commands') -Force
  Write-Host "Installed agents and commands to $dest"
  Write-Host "Hooks, settings, and templates are project-scoped - run this again with -Target inside each repo."
  exit 0
}

if (-not $Target) {
  Write-Error "usage: .\install.ps1 -Target C:\path\to\project   (or -User)"
}

$dirs = @(
  '.claude\agents', '.claude\commands', '.claude\hooks',
  'docs\sow', 'docs\adr', 'docs\tasks', 'docs\reviews', 'docs\releases',
  'templates'
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path (Join-Path $Target $d) | Out-Null }

Copy-Item "$Kit\agents\*.md"     (Join-Path $Target '.claude\agents')   -Force
Copy-Item "$Kit\commands\*.md"   (Join-Path $Target '.claude\commands') -Force
Copy-Item "$Kit\hooks\*.mjs"     (Join-Path $Target '.claude\hooks')    -Force
Copy-Item "$Kit\templates\*.md"  (Join-Path $Target 'templates')        -Force

function Copy-IfMissing($src, $dst) {
  if (-not (Test-Path $dst)) { Copy-Item $src $dst -Force }
}
Copy-IfMissing "$Kit\settings.template.json"          (Join-Path $Target '.claude\settings.json')
Copy-IfMissing "$Kit\pipeline.example.json"           (Join-Path $Target '.claude\pipeline.json')
Copy-IfMissing "$Kit\.gitattributes"                  (Join-Path $Target '.gitattributes')
Copy-IfMissing "$Kit\templates\board-template.md"     (Join-Path $Target 'docs\tasks\BOARD.md')
Copy-IfMissing "$Kit\templates\DECISIONS-template.md" (Join-Path $Target 'docs\DECISIONS.md')

foreach ($dep in @('node', 'git')) {
  if (-not (Get-Command $dep -ErrorAction SilentlyContinue)) {
    Write-Warning "'$dep' is not on PATH - the hooks need it."
  }
}

@"

Installed into $Target

  .claude\agents\      tech-lead, ba-analyst, developer, qa-reviewer, deployer
  .claude\commands\    intake prd architect bootstrap tasks build verify approve board ship-next release
  .claude\hooks\       *.mjs - run with node, no bash or jq required
  .claude\pipeline.json  set appDir / lintCommand / reviewerPaths after /bootstrap
  templates\           edit stack-profiles.md to match YOUR infrastructure
  docs\sow\            put the signed scope of work here

Next:
  1. Copy the SOW into docs\sow\
  2. cd $Target ; git init ; git add -A ; git commit -m "Agent kit"
  3. claude --agent tech-lead
  4. /intake
"@ | Write-Host
