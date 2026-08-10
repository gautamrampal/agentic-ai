#!/usr/bin/env node
// SubagentStop (matcher: ^developer$). The cheap half of Gate 1, run before the
// lead ever sees the report. Exit 2 sends the message back and the developer
// keeps working. Commands come from .claude/pipeline.json.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readInput, projectDir, config, block, allow, git } from './_lib.mjs';

const input = await readInput();
// Never re-block a stop that is already being handled — that is how stop hooks
// turn into infinite loops.
if (input?.stop_hook_active) allow();

const root = projectDir();
const cfg = config(root);
const appDir = join(root, cfg.appDir || '.');
const problems = [];

if (cfg.lintCommand) {
  try {
    execSync(cfg.lintCommand, { cwd: appDir, encoding: 'utf8', stdio: 'pipe' });
  } catch (e) {
    const out = `${e.stdout || ''}${e.stderr || ''}`.trim().slice(0, 4000);
    problems.push(`Lint is failing. Fix these before you report:\n${out}`);
  }
}

const branch = git(root, 'branch --show-current');
if (!branch.startsWith('task/')) {
  problems.push(`You are on branch '${branch || '(none)'}'. Work belongs on task/T-XXX-slug.`);
}

if (git(root, 'status --porcelain')) {
  problems.push('Uncommitted changes are still in the working tree. Commit them as "T-XXX: <what changed>".');
}

const board = join(root, 'docs', 'tasks', 'BOARD.md');
if (existsSync(board) && !readFileSync(board, 'utf8').includes('IN_REVIEW')) {
  problems.push('No task is IN_REVIEW on the board. Update docs/tasks/BOARD.md before finishing.');
}

if (problems.length) block(problems.join('\n\n'));
allow();
