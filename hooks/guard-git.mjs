#!/usr/bin/env node
// PreToolUse (Bash | PowerShell). Stops the git mistakes that are expensive to
// undo when an agent makes them unattended.
import { readInput, projectDir, block, allow, git } from './_lib.mjs';

const input = await readInput();
const cmd = input?.tool_input?.command || '';
if (!cmd) allow();

if (/git\s+push\s+.*(--force|-f)\b/.test(cmd)) {
  block('Blocked: force push. Rebase or open a new branch instead.');
}

if (/git\s+(reset\s+--hard|clean\s+-[a-z]*f)/.test(cmd)) {
  block('Blocked: destructive git command. Commit or stash first, then ask the tech lead.');
}

if (/git\s+commit/.test(cmd)) {
  const branch = git(projectDir(), 'branch --show-current');
  if (branch === 'main' || branch === 'master') {
    block(`Blocked: commit on '${branch}'. Work happens on task/T-XXX-slug; only the tech lead merges.`);
  }
}

allow();
