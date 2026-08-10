// Shared helpers for the pipeline hooks. Node builtins only — no jq, no bash,
// no PowerShell. Runs identically on Windows, WSL, macOS, and Linux.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { execSync } from 'node:child_process';

/** Reads the hook's JSON payload from stdin. */
export async function readInput() {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    // Payload arrived but did not parse. Guards that fail closed check this.
    return { __unparsed: true };
  }
}

/** Project root: the env var Claude Code sets, else the git root, else cwd. */
export function projectDir() {
  if (process.env.CLAUDE_PROJECT_DIR) return process.env.CLAUDE_PROJECT_DIR;
  try {
    return execSync('git rev-parse --show-toplevel', { encoding: 'utf8' }).trim();
  } catch {
    return process.cwd();
  }
}

/** .claude/pipeline.json — per-project commands and paths. */
export function config(root) {
  const file = join(root, '.claude', 'pipeline.json');
  if (!existsSync(file)) return {};
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return {};
  }
}

/** Blocks the tool call and hands the message back to the agent as feedback. */
export function block(message) {
  process.stderr.write(message + '\n');
  process.exit(2);
}

export function allow() {
  process.exit(0);
}

/** Compares paths with separators normalised, so Windows backslashes match. */
export function normalise(p) {
  return String(p).split(sep).join('/').replace(/\/+/g, '/');
}

/** Path relative to the project root, forward slashes, no leading ./ */
export function relativeToRoot(root, file) {
  const abs = resolve(file);
  const nRoot = normalise(root).replace(/\/$/, '');
  const nAbs = normalise(abs);
  return nAbs.startsWith(nRoot + '/') ? nAbs.slice(nRoot.length + 1) : nAbs;
}

export function git(root, args) {
  try {
    return execSync(`git ${args}`, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}
