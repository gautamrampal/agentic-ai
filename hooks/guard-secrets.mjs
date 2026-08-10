#!/usr/bin/env node
// PreToolUse (Bash | PowerShell). Refuses to stage or commit anything that
// looks like a credential. Blunt, cheap, and it pays for itself once.
import { readInput, projectDir, block, allow, git } from './_lib.mjs';

const input = await readInput();
const cmd = input?.tool_input?.command || '';
if (!/git\s+(add|commit)/.test(cmd)) allow();

const root = projectDir();
const status = git(root, 'status --porcelain');
if (!status) allow();

const SECRET = /(^|\/)(\.env(\..+)?|.*\.pem|.*\.key|id_rsa|.*\.p12|.*\.pfx|.*\.keystore|.*credentials.*\.json)$/i;

const bad = status
  .split(/\r?\n/)
  .map((l) => l.slice(3).trim().replace(/^"|"$/g, ''))
  .filter((f) => f && SECRET.test(f.split('\\').join('/')));

if (bad.length) {
  block(
    'Blocked: these look like secrets and are untracked or modified:\n  ' +
      bad.join('\n  ') +
      '\nAdd them to .gitignore and keep the values in the environment. Never commit them.'
  );
}

allow();
