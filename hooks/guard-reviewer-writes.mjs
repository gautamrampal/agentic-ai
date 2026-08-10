#!/usr/bin/env node
// PreToolUse (Write|Edit) on qa-reviewer. The reviewer tests code; it never
// repairs it. Allowed paths come from .claude/pipeline.json -> reviewerPaths.
import { readInput, projectDir, config, block, allow, relativeToRoot, normalise } from './_lib.mjs';

const input = await readInput();

// Fail closed: an unreadable payload must not become a free pass on a guard
// whose whole job is stopping writes.
if (input.__unparsed) {
  block('Blocked: the reviewer write-guard could not read the tool payload, so the write is refused. Report the change as a finding instead.');
}

const file = input?.tool_input?.file_path;
if (!file) allow();

const root = projectDir();
const allowed = config(root).reviewerPaths || ['tests/', 'test/', 'spec/', 'docs/reviews/', 'docs/tasks/BOARD.md'];

const rel = relativeToRoot(root, file);
if (allowed.some((p) => rel === normalise(p) || rel.startsWith(normalise(p)))) allow();

block(
  `Blocked: the reviewer may only write to ${allowed.join(', ')}. ` +
    `Report '${rel}' as a finding instead of editing it.`
);
