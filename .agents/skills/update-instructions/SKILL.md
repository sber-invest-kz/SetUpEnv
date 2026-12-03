---
name: update-instructions
description: Preserve verified LocalSber knowledge or save a resumable task checkpoint without publishing changes.
---

# Preserve knowledge and resume safely

For `--checkpoint`, record the tracker task ID, owner, checkout and branch, relevant revision, verified results, pending operations, blockers, and next step in the task history. Keep remaining limits and operation IDs available for resumption. Exclude secrets, tokens, and raw transcripts. On resume, reread the checkpoint and reconcile it with Git, Orca, and tracker state before repeating any operation.

For `--no-delivery` or a request to preserve knowledge, review the actual evidence. Add lasting decisions, rationale, and known failure modes to existing project docs. Keep durable workspace rules in `AGENTS.md`, repeatable procedures in skills, and changing task state in the tracker. Search for prior guidance before editing, resolve conflicts explicitly, and skip edits when there is no reusable change.

Review the resulting diff and report what was captured and what remains uncertain. Publishing and deployment follow their own authorization and review procedures.

Adapted from the [AI Learning knowledge and checkpoint workflow](https://github.com/mbk-dev/ai-learning/blob/cae14d5/docs/update-instructions-setup-prompt.md).
