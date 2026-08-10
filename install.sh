#!/usr/bin/env bash
# Install the agent kit into a project. macOS / Linux / WSL / Git Bash.
#   ./install.sh /path/to/project     |     ./install.sh --user
set -euo pipefail
KIT="$(cd "$(dirname "$0")" && pwd)"

if [ "${1:-}" = "--user" ]; then
  mkdir -p "$HOME/.claude/agents" "$HOME/.claude/commands"
  cp "$KIT"/agents/*.md "$HOME/.claude/agents/"
  cp "$KIT"/commands/*.md "$HOME/.claude/commands/"
  echo "Installed agents and commands to ~/.claude/"
  exit 0
fi

TARGET="${1:-}"
[ -z "$TARGET" ] && { echo "usage: ./install.sh /path/to/project  (or --user)" >&2; exit 1; }

mkdir -p "$TARGET"/.claude/{agents,commands,hooks} \
         "$TARGET"/docs/{sow,adr,tasks,reviews,releases} "$TARGET"/templates

cp "$KIT"/agents/*.md    "$TARGET/.claude/agents/"
cp "$KIT"/commands/*.md  "$TARGET/.claude/commands/"
cp "$KIT"/hooks/*.mjs    "$TARGET/.claude/hooks/"
cp "$KIT"/templates/*.md "$TARGET/templates/"

[ -f "$TARGET/.claude/settings.json" ]  || cp "$KIT/settings.template.json"          "$TARGET/.claude/settings.json"
[ -f "$TARGET/.claude/pipeline.json" ]  || cp "$KIT/pipeline.example.json"           "$TARGET/.claude/pipeline.json"
[ -f "$TARGET/.gitattributes" ]         || cp "$KIT/.gitattributes"                  "$TARGET/.gitattributes"
[ -f "$TARGET/docs/tasks/BOARD.md" ]    || cp "$KIT/templates/board-template.md"     "$TARGET/docs/tasks/BOARD.md"
[ -f "$TARGET/docs/DECISIONS.md" ]      || cp "$KIT/templates/DECISIONS-template.md" "$TARGET/docs/DECISIONS.md"

for dep in node git; do command -v "$dep" >/dev/null || echo "WARNING: '$dep' not found — the hooks need it."; done

echo
echo "Installed into $TARGET"
echo "Next: put the SOW in docs/sow/, git init, then 'claude --agent tech-lead' and /intake"
